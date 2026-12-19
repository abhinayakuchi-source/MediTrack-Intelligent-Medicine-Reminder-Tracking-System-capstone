import React,{useState,useEffect} from 'react';
import {request} from '../utils/api.js';
export default function NotificationPage({token}){
  const [rows,setRows]=useState([]),[busy,setBusy]=useState(false),[error,setError]=useState(''),[loaded,setLoaded]=useState(false);
  const refresh=async()=>{setBusy(true);setError('');try{
    await request('/notifications/refresh',{method:'POST',token});
    setRows(await request('/notifications',{token}));
  }catch(e){setError(e.message);}finally{setBusy(false);setLoaded(true);}};
  useEffect(()=>{refresh();const t=setInterval(refresh,60000);return()=>clearInterval(t);},[token]);
  async function read(id){try{await request('/notifications/'+id+'/read',{method:'PATCH',token});setRows(v=>v.map(n=>n._id===id?{...n,read:true}:n));}catch(e){setError(e.message);}}
  return <div className="v2-page"><header className="page-heading"><div><h1>Notifications</h1><p className="muted">{rows.filter(n=>!n.read).length} unread · Sample reminder events (IST)</p></div><button className="secondary" disabled={busy} onClick={refresh}>{busy?'Refreshing…':'Refresh'}</button></header>
  <section className="panel v2-panel"><p className="muted">In-app events refresh while this page is open. Email requires the configured reminder job; it is not guaranteed or intended for medical use.</p>{error&&<div className="error-box" role="alert">{error}</div>}
  {!loaded?<p>Loading…</p>:rows.length===0?<div className="empty">No reminder events yet.</div>:rows.map(n=><div className={'v2-row '+(!n.read?'v2-unread':'')} key={n._id}><div className="v2-avatar">{n.event==='due'?'!':'◷'}</div><div className="v2-grow"><strong>{n.event==='due'?'Scheduled reminder':'Schedule not marked complete'}</strong><small>{n.familyName} · {n.medicineName} · {n.date} {n.time} IST</small><small>Email: {n.emailStatus}</small></div>{!n.read&&<button className="small-button" onClick={()=>read(n._id)}>Mark read</button>}</div>)}
  </section></div>
}
