import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import { request } from '../utils/api.js';
import {
  localDate, localTime, displayDate, displayTime, reminderLabel,
  sortMedicines, DUE_WINDOW_MINUTES, dashboardSchedule
} from '../utils/reminders.js';
import './dashboard.css';
import {matchMember,memberName,exportSchedules} from '../utils/family.js';

const STATUS_DETAILS = [
  ['Upcoming', 'Scheduled for later', 'upcoming'],
  ['Due Now', 'Within reminder window', 'due'],
  ['Missed', 'Past reminder window', 'missed'],
  ['Taken', 'Marked as complete', 'taken']
];

function ScheduleSummary({ counts, total, ready, completion, range }) {
  const taken = counts.Taken || 0;
  return (
    <section className="dashboard-overview" aria-label="Schedule completion summary">
      <div className="overview-copy">
        <span className="overview-range">{range}</span>
        <h2>Schedule completion</h2>
        <p>{ready
          ? total ? <><strong>{taken} of {total}</strong> entries marked as Taken</> : 'No entries in this schedule yet.'
          : 'Schedule data is not available yet.'}</p>
        <div className="overview-numbers">
          <div><strong>{ready ? total : '—'}</strong><span>Total entries</span></div>
          <div><strong>{ready ? taken : '—'}</strong><span>Completed</span></div>
          <div><strong>{ready ? total - taken : '—'}</strong><span>Remaining</span></div>
        </div>
      </div>
      <div className="overview-progress">
        <div
          className="completion-ring"
          style={{ '--progress': (ready ? completion : 0) + '%' }}
          role="progressbar"
          aria-label="Schedule completion"
          aria-valuenow={ready ? completion : undefined}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="completion-center">
            <strong>{ready ? completion + '%' : '—'}</strong>
            <span>Completed</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Dashboard({ token, user }) {
  const location = useLocation();
  const [now, setNow] = useState(() => new Date());
  // Open the date just saved by MedicineForm, including past/future dates.
  const [day, setDay] = useState(() => dashboardSchedule(location.state?.scheduleDate).day);
  const [mode, setMode] = useState(() => dashboardSchedule(location.state?.scheduleDate).mode);
  const [items, setItems] = useState([]);
  const [members,setMembers]=useState([]);
  const [familyError,setFamilyError]=useState('');
  const [member,setMember]=useState(location.state?.scheduleMember||'all');
  const [month,setMonth]=useState(()=>localDate().slice(0,7));
  useEffect(()=>{const controller=new AbortController();request('/family',{token,signal:controller.signal}).then(data=>{if(!controller.signal.aborted)setMembers(data);}).catch(err=>{if(!controller.signal.aborted)setFamilyError(err.message);});return()=>controller.abort();},[token,location.key]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(location.state?.notice || '');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState('');
  const [confirm, setConfirm] = useState(null);

  // Keep the local reminder clock current while the dashboard is open.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const today = localDate(now);
  const selected=mode==='all'?'':mode==='today'?'date='+today:mode==='date'?'date='+day:'month='+(mode==='month'?today.slice(0,7):month);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setItems([]);
    (async () => {
      try {
        const result = await request('/medicines' + (selected ? '?' + selected : ''), {
          token, signal: controller.signal
        });
        if (!Array.isArray(result)) throw new Error('Invalid medicine list received from the server.');
        if (!controller.signal.aborted) setItems(result);
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [token, selected, refresh, location.key]);

  // Derive summary metrics from the selected schedule, not only filtered rows.
  const labeled = useMemo(
    () => sortMedicines(items).filter(m=>matchMember(m.familyMemberId,member,members)).map(m => ({ ...m, label: reminderLabel(m, now) })),
    [items, now, member, members]
  );
  const counts = labeled.reduce((a, m) => ({ ...a, [m.label]: (a[m.label] || 0) + 1 }), {});
  const visible = labeled.filter(m =>
    (filter === 'All' || m.label === filter) &&
    [m.medicineName, m.dosage, m.notes,memberName(m.familyMemberId,members)].some(s => String(s ?? '').toLowerCase().includes(search.trim().toLowerCase()))
  );
  const completion = labeled.length ? Math.round((counts.Taken || 0) * 100 / labeled.length) : 0;
  const ready = !loading && (!error || items.length > 0);
  const dateRange=mode==='today'?'Today':mode==='all'?'All dates':mode==='date'?displayDate(day):new Date((mode==='month'?today.slice(0,7):month)+'-01T12:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long'});
  const memberRange=member==='all'?'All family':member==='parents'?'My parents':member==='kids'?'My kids':member==='self'?'Myself':memberName(member,members);
  const range=dateRange+' · '+memberRange;
  const breakdown=[{_id:null,name:'Myself'},...members].map(m=>{
    const group=labeled.filter(x=>(x.familyMemberId||null)===m._id);return {...m,total:group.length,done:group.filter(x=>x.status==='Taken').length};
  }).filter(m=>m.total>0);

  async function action(id, kind) {
    setBusy(id);
    setError('');
    setNotice('');
    try {
      if (kind === 'delete') {
        await request('/medicines/' + id, { method: 'DELETE', token });
        setItems(v => v.filter(m => m._id !== id));
        setNotice('Medicine deleted.');
      } else {
        const updated = await request('/medicines/' + id + '/taken', { method: 'PATCH', token });
        setItems(v => v.map(m => m._id === id ? updated : m));
        setNotice('Medicine marked as Taken.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy('');
      setConfirm(null);
    }
  }

  return (
    <div className="professional-dashboard">
      <header className="dashboard-heading">
        <div>
          <div className="dashboard-date">{displayDate(today)}</div>
          <h1>Family medicine dashboard</h1>
          <p className="muted">Welcome, {user.name.split(' ')[0]}.</p>
        </div>
        <Link to="/medicines/new" className="primary dashboard-add">＋ Add medicine</Link>
      </header>

      <div className="schedule-tools dashboard-tools">
        <div className="segments" aria-label="Schedule range">
          {[['today', 'Today'], ['date', 'Choose date'], ['month','This month'], ['choose-month','Choose month'], ['all','All dates']].map(([value, label]) =>
            <button key={value} className={mode === value ? 'selected' : ''} aria-pressed={mode === value}
              onClick={() => { setMode(value); setFilter('All'); }}>{label}</button>
          )}
        </div>
        {mode === 'date' &&
          <input className="date-filter" aria-label="Select schedule date" type="date" value={day}
            onChange={e => { if (e.target.value) setDay(e.target.value); }} />}
                {mode==='choose-month'&&<input className="date-filter" type="month" aria-label="Choose month" value={month} onChange={e=>e.target.value&&setMonth(e.target.value)}/>}
        <div className="v2-family-filter"><label htmlFor="member-filter">Family</label><select id="member-filter" value={member} onChange={e=>{setMember(e.target.value);setFilter('All');}}>
          <option value="all">All family members</option><option value="self">Myself</option><option value="parents">My parents (both)</option><option value="kids">My kids (all)</option>
          {members.map(m=><option key={m._id} value={m._id}>{m.name} ({m.relationship}{m.archived?', archived':''})</option>)}
        </select><Link to="/family" className="small-button">Manage family</Link></div>
        <div className="clock"><span className="live-dot" />{displayTime(localTime(now))} · IST</div>
      </div>

      {familyError&&<div className="error-box" role="alert">Family profiles could not load: {familyError}</div>}
      <ScheduleSummary counts={counts} total={labeled.length} ready={ready} completion={completion} range={range} />

      <section className="dashboard-metrics" aria-label="Reminder status summary">
        {STATUS_DETAILS.map(([label, description, tone]) => (
          <button type="button" key={label} aria-pressed={filter === label}
            aria-label={'Filter medicines: ' + label}
            className={'metric-card metric-' + tone + (filter === label ? ' metric-selected' : '')}
            onClick={() => setFilter(current => current === label ? 'All' : label)}>
            <div className="metric-heading"><StatusBadge status={label} /><span className="metric-filter" aria-hidden="true">↗</span></div>
            <strong>{ready ? counts[label] || 0 : '—'}</strong>
            <small>{description}</small>
          </button>
        ))}
      </section>

      {!loading && !error && counts['Due Now'] > 0 &&
        <div className="due-banner dashboard-due" role="status">
          <span className="banner-icon" aria-hidden="true">!</span>
          <div><strong>{counts['Due Now']} medicine{counts['Due Now'] !== 1 ? 's' : ''} due now</strong>
            <div>Review the sample reminders currently in the reminder window.</div>
          </div>
          <button className="link-button" onClick={() => setFilter('Due Now')}>View due</button>
        </div>}

      {notice && <div className="notice" role="status">{notice}
        <button className="link-button" onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}
      {error && <div className="error-box" role="alert">{error}
        <button className="link-button" onClick={() => setRefresh(v => v + 1)}>Retry</button></div>}

      <section className="panel schedule-panel">
        <div className="panel-header">
          <div>
            <h2>{dateRange+' medicines'}</h2>
            <p className="muted">{loading ? 'Loading schedule…' : visible.length + ' of ' + labeled.length + ' entries'}</p>
          </div>
          <div className="filters">
            <input type="search" aria-label="Search medicines" placeholder="Search medicines" value={search}
              onChange={e => setSearch(e.target.value)} />
            <select aria-label="Filter by reminder" value={filter} onChange={e => setFilter(e.target.value)}>
              {['All', 'Upcoming', 'Due Now', 'Missed', 'Taken'].map(s => <option key={s}>{s}</option>)}
            </select>
            <button type="button" className="small-button" disabled={loading || !!busy}
              onClick={() => setRefresh(v => v + 1)}>Refresh</button>
            <button className="small-button" disabled={!ready||!labeled.length} onClick={()=>exportSchedules(labeled,members)}>Download CSV</button>
          </div>
        </div>

        {loading ? <div className="empty" role="status">Loading your schedule…</div>
          : visible.length === 0 ?
            <div className="empty">
              <strong>{error ? 'Schedule unavailable' : items.length ? 'No matching medicines' : 'No medicines scheduled'}</strong>
              <p>{items.length ? 'Try changing your search or filter.' : error ? 'Retry loading your schedule.' : 'Add a fictional entry to get started.'}</p>
              {!error && (items.length
                ? <button className="secondary" onClick={() => { setFilter('All'); setSearch('');setMember('all'); }}>Clear filters</button>
                : <Link className="secondary" to="/medicines/new">Add medicine</Link>)}
            </div>
            : <div className="table-scroll">
              <table>
                <thead><tr><th scope="col">Time</th><th scope="col">Medicine / dosage</th><th scope="col">Reminder</th><th scope="col">Actions</th></tr></thead>
                <tbody>
                  {visible.map(m => (
                    <tr key={m._id}>
                      <td><strong className="schedule-time">{displayTime(m.time)}</strong>{['all','month','choose-month'].includes(mode) && <small>{m.date}</small>}</td>
                      <td><div className="medicine-name">{m.medicineName}</div><small>{memberName(m.familyMemberId,members)} · {m.dosage}{m.notes ? ' · ' + m.notes : ''}</small></td>
                      <td><StatusBadge status={m.label} /></td>
                      <td><div className="actions">
                        {m.status !== 'Taken' && <button className="small-button take" disabled={!!busy} onClick={() => action(m._id, 'taken')}>{busy === m._id && !confirm ? 'Saving…' : 'Mark taken'}</button>}
                        <Link className="small-button" to={'/medicines/' + m._id + '/edit'}>Edit</Link>
                        <button className="small-button danger" disabled={!!busy} onClick={() => setConfirm(m)}>Delete</button>
                      </div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>}
        <div className="panel-footer">Due Now = scheduled time reached, within {DUE_WINDOW_MINUTES} minutes. Labels refresh automatically while this dashboard is open.</div>
      </section>

      <section className="panel v2-analytics"><h2>Family completion analytics</h2><p className="muted">Selected period and family scope · recorded Taken status only</p>
      {!ready?<p>Schedule data unavailable.</p>:breakdown.length===0?<p className="muted">No entries in the selected scope.</p>:<div className="v2-bars">{breakdown.map(m=>{const pct=Math.round(m.done*100/m.total);return <div key={m._id||'self'}><div className="v2-bar-label"><strong>{m.name}</strong><span>{m.done}/{m.total} · {pct}%</span></div><div role="progressbar" aria-label={m.name+' completion'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="v2-bar"><span style={{width:pct+'%'}}/></div></div>;})}</div>}
      </section>
      {confirm && <div className="modal-backdrop" onClick={() => !busy && setConfirm(null)}>
        <section role="dialog" aria-modal="true" aria-labelledby="delete-title" className="modal" onClick={e => e.stopPropagation()}>
          <h2 id="delete-title">Delete {confirm.medicineName}?</h2>
          <p className="muted">This removes the selected sample schedule permanently.</p>
          <div className="modal-actions">
            <button className="secondary" disabled={!!busy} onClick={() => setConfirm(null)}>Cancel</button>
            <button className="danger-button" disabled={!!busy} onClick={() => action(confirm._id, 'delete')}>{busy ? 'Deleting…' : 'Delete medicine'}</button>
          </div>
        </section>
      </div>}
    </div>
  );
}
