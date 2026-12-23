import React,{useState,useEffect,useCallback,useRef} from 'react';
import {request} from '../utils/api.js';
import {localDate,displayDate,displayTime,reminderLabel} from '../utils/reminders.js';
import {profilesWithProgress} from '../utils/progress.js';
import {CompletionTag} from '../components/FamilyProgress.jsx';
export default function NotificationPage({token}){
  const [rows,setRows]=useState([]),[items,setItems]=useState([]),[members,setMembers]=useState([]);
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[loaded,setLoaded]=useState(false);
  const [member,setMember]=useState('all'),[now,setNow]=useState(()=>new Date());
  const generation=useRef(0);
  const [loadedDay,setLoadedDay]=useState('');
  const today=localDate(now);
  const refresh=useCallback(async(signal)=>{
    const ticket=++generation.current;
    const current=()=>!signal?.aborted&&ticket===generation.current;
    setBusy(true);setError('');
    try{
      const day=localDate();
      await request('/notifications/refresh',{method:'POST',token,signal});
      const [history,medicines,profiles]=await Promise.all([
        request('/notifications',{token,signal}),request('/medicines?date='+day,{token,signal}),request('/family',{token,signal})
      ]);
      if(![history,medicines,profiles].every(Array.isArray))throw new Error('Invalid notification data.');
      if(current()){setRows(history);setItems(medicines);setMembers(profiles);setNow(new Date());setLoadedDay(day);setLoaded(true);}
    }catch(e){if(current()){setError(e.message);setLoaded(false);}}finally{if(current())setBusy(false);}
  },[token]);
  useEffect(()=>{const ctrl=new AbortController();refresh(ctrl.signal);const t=setInterval(()=>refresh(ctrl.signal),60000);const clock=setInterval(()=>setNow(new Date()),15000);return()=>{generation.current++;ctrl.abort();clearInterval(t);clearInterval(clock);};},[refresh]);
  async function read(id){try{await request('/notifications/'+id+'/read',{method:'PATCH',token});setRows(v=>v.map(n=>n._id===id?{...n,read:true}:n));}catch(e){setError(e.message);}}
  const selected=(id)=>(member==='all'||(member==='self'&&!id)||member===id);
  const profiles=profilesWithProgress(items.filter(x=>x.date===today),members,now,false).filter(p=>selected(p._id));
  const history=rows.filter(n=>member==='all'||(Object.hasOwn(n,'familyMemberId')&&n.familyMemberId!==undefined&&selected(n.familyMemberId)&&n.familyName));
  return <div className="v2-page"><header className="page-heading"><div><h1>Notifications</h1><p className="muted">{rows.filter(n=>!n.read).length} unread historical events · IST</p></div><button className="secondary" disabled={busy} onClick={()=>refresh()}>{busy?'Refreshing…':'Refresh'}</button></header>
    {error&&<div className="error-box" role="alert">{error}</div>}
    <section className="panel v2-panel v3-section">
      <div className="v3-section-header"><div><h2>Today's family reminders</h2><p className="muted">{displayDate(today)} · Live schedule summary, including later reminders</p></div><label>Family member <select value={member} onChange={e=>setMember(e.target.value)}><option value="all">All members</option><option value="self">Myself</option>{members.map(m=><option key={m._id} value={m._id}>{m.name}{m.archived?' (archived)':''}</option>)}</select></label></div>
      {!loaded||loadedDay!==today?<div className="empty">{busy?'Loading…':'Refresh to load today’s schedule.'}</div>:profiles.length===0?<div className="empty">No active profile in this selection.</div>:profiles.map(p=><article className="v3-profile-card v3-notification-card" key={p._id||'self'}>
        <div className="v3-card-head"><div className="v2-avatar" aria-hidden="true">{p.name.slice(0,1).toUpperCase()}</div><div className="v2-grow"><strong>{p.name}</strong><small>{p.taken}/{p.total} marked Taken today</small></div><CompletionTag status={p.status}/></div>
        {p.total===0?<p className="muted">No sample medicine scheduled today.</p>:p.status==='Completed'?<p className="v3-success">All today's scheduled entries have been marked Taken.</p>:p.entries.filter(m=>m.status!=='Taken').map(m=><div className="v2-row" key={m._id}><div className="v2-grow"><strong>{m.medicineName} — scheduled today</strong><small>{displayTime(m.time)} IST</small></div><span className="v3-status v3-pending">{reminderLabel(m,now)}</span></div>)}
      </article>)}
      <p className="muted">These messages are calculated from today’s records and update while this page is open; they do not send separate emails or push messages.</p>
    </section>
    <section className="panel v2-panel"><h2>Reminder event history</h2><p className="muted">Existing due and unconfirmed events, with read status. Email requires the configured reminder job and is not guaranteed.</p>
      {!loaded?<p>{busy?'Loading…':'History unavailable.'}</p>:history.length===0?<div className="empty">No events for this selection.</div>:history.map(n=><div className={'v2-row '+(!n.read?'v2-unread':'')} key={n._id}><div className="v2-avatar">{n.event==='due'?'!':'◷'}</div><div className="v2-grow"><strong>{n.event==='due'?'Scheduled reminder':'Schedule not marked complete'}</strong><small>{n.familyName} · {n.medicineName} · {n.date} {n.time} IST</small><small>Email: {n.emailStatus}</small></div>{!n.read&&<button className="small-button" onClick={()=>read(n._id)}>Mark read</button>}</div>)}
    </section>
  </div>;
}
