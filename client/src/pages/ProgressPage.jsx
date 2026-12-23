import React,{useEffect,useMemo,useState} from 'react';
import { Link } from 'react-router-dom';
import { request } from '../utils/api.js';
import { localDate } from '../utils/reminders.js';
import { memberName, matchMember } from '../utils/family.js';
import { withinPeriod, medicineProgress, seriesProgress } from '../utils/progress.js';
import FamilyProgress,{ProgressBar,CompletionTag} from '../components/FamilyProgress.jsx';
export default function ProgressPage({token}) {
  const [rows,setRows]=useState([]),[members,setMembers]=useState([]);
  const [busy,setBusy]=useState(true),[error,setError]=useState(''),[refresh,setRefresh]=useState(0);
  const [now,setNow]=useState(()=>new Date());
  const [start,setStart]=useState(()=>localDate().slice(0,7)+'-01');
  const [end,setEnd]=useState(()=>localDate());
  const [member,setMember]=useState('all');
  useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),15000);return()=>clearInterval(timer);},[]);
  useEffect(()=>{
    const ctrl=new AbortController();
    setBusy(true);setError('');setRows([]);setMembers([]);
    Promise.all([request('/medicines',{token,signal:ctrl.signal}),request('/family',{token,signal:ctrl.signal})])
      .then(([a,b])=>{if(!ctrl.signal.aborted){if(!Array.isArray(a)||!Array.isArray(b))throw new Error('Invalid schedule data.');setRows(a);setMembers(b);}})
      .catch(e=>{if(!ctrl.signal.aborted)setError(e.message);}).finally(()=>{if(!ctrl.signal.aborted)setBusy(false);});
    return()=>ctrl.abort();
  },[token,refresh]);
  const valid=!!start&&!!end&&start<=end;
  const scoped=useMemo(()=>rows.filter(row=>matchMember(row.familyMemberId,member,members)),[rows,member,members]);
  const period=useMemo(()=>withinPeriod(scoped,start,end),[scoped,start,end]);
  const medicines=medicineProgress(period,now);
  const series=seriesProgress(scoped,now).filter(s=>s.start<=end&&s.end>=start || s.firstScheduled<=end&&s.lastScheduled>=start);
  const chooseToday=()=>{const day=localDate(now);setStart(day);setEnd(day);};
  const chooseMonth=()=>{const day=localDate(now);setStart(day.slice(0,7)+'-01');setEnd(day);};
  const chooseAll=()=>{const dates=scoped.map(x=>x.date).sort();const day=localDate(now);setStart(dates[0]||day);setEnd(dates.at(-1)||day);};
  return <div className="v2-page v3-page">
    <header className="page-heading"><div><h1>Completion history</h1><p className="muted">Track recorded medicine schedules by family member and period (IST).</p></div><Link className="secondary" to="/dashboard">Dashboard</Link></header>
    <section className="panel v3-section">
      <div className="v3-controls"><label>From<input type="date" value={start} onChange={e=>setStart(e.target.value)}/></label><label>To<input type="date" value={end} min={start} onChange={e=>setEnd(e.target.value)}/></label>
      <label>Family member<select value={member} onChange={e=>setMember(e.target.value)}><option value="all">All members</option><option value="self">Myself</option>{members.map(m=><option value={m._id} key={m._id}>{m.name}{m.archived?' (archived)':''}</option>)}</select></label>
      <div className="v3-preset"><button className="small-button" onClick={chooseToday}>Today</button><button className="small-button" onClick={chooseMonth}>Month to date</button><button className="small-button" disabled={busy||!!error} onClick={chooseAll}>All dates</button><button className="small-button" disabled={busy} onClick={()=>setRefresh(x=>x+1)}>Refresh</button></div></div>
      {!valid&&<p className="error-box" role="alert">Choose a valid start and end date.</p>}
      {error&&<p className="error-box" role="alert">{error}</p>}
    </section>
    {busy?<div className="panel empty" role="status">Loading schedule history…</div>:!error&&valid&&<>
      {member==='all'&&<FamilyProgress items={period} members={members} now={now} range={start+' to '+end}/>}
      <section className="panel v3-section"><h2>Medicine completion by selected period</h2><p className="muted">Counts existing entries in the inclusive date range. Earlier V2 records can be reviewed here, without guessing which belonged to the same recurring series.</p>
      {medicines.length===0?<div className="empty">No schedules in this period.</div>:<div className="table-scroll"><table><thead><tr><th>Family member</th><th>Sample medicine</th><th>Recorded date span</th><th>Progress</th><th>Status</th></tr></thead><tbody>
      {medicines.map(m=><tr key={m.key}><td>{memberName(m.familyMemberId,members)}</td><td><strong>{m.name}</strong><small>{m.dosage}</small></td><td>{m.first} – {m.last}</td><td><div className="v3-progress-label">{m.taken}/{m.total} · {m.percent}%</div><ProgressBar value={m.percent} label={m.name+' progress'}/><small>{m.missed} missed · {m.remaining} remaining</small></td><td><CompletionTag status={m.status}/></td></tr>)}</tbody></table></div>}
      </section>
      <section className="panel v3-section"><h2>Full recurring schedule progress</h2><p className="muted">Shows the entire planned schedule when its dates overlap the selected period. Only newly created V3 recurring schedules have a recorded series identity.</p>
      {!series.length?<div className="empty">No recurring series in this selection. Create a repeating sample schedule to track its full period.</div>:<div className="v3-family-grid">{series.map(s=><article className="v3-profile-card" key={s.id}><div className="v3-card-head"><div className="v2-grow"><strong>{s.name}</strong><small>{memberName(s.familyMemberId,members)} · {s.frequency}</small></div><CompletionTag status={s.status}/></div><p className="v3-date-range">Planned: {s.start} – {s.end}</p><p className="muted">Current entry dates: {s.firstScheduled} – {s.lastScheduled}</p><div className="v3-stat-line"><span>{s.calendarDays} calendar days planned</span><span>{s.elapsedDays} days reached</span><span>{s.daysLeft} calendar days remaining after today</span></div><div className="v3-progress-label"><strong>{s.taken}/{s.total} recorded Taken</strong>{s.percent}%</div><ProgressBar value={s.percent} label={s.name+' series completion'}/><div className="v3-stat-line"><span>{s.remaining} outstanding</span><span>{s.missed} missed</span></div>{s.removed>0&&<p className="v3-warning">{s.removed} original entries removed or reassigned; not counted as completed.</p>}</article>)}</div>}
      <p className="muted">Completed means all planned sample entries have been marked Taken, not that treatment has ended. No medical advice or treatment decisions.</p></section>
    </>}
  </div>;
}
