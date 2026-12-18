import React,{useEffect,useState} from 'react';
import {request} from '../utils/api.js';
const blank={name:'',relationship:'Father',permissionConfirmed:false};
export default function FamilyPage({token}){
  const [rows,setRows]=useState([]),[values,setValues]=useState(blank),[edit,setEdit]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true);
  const load=async()=>{try{setRows(await request('/family',{token}));}catch(e){setError(e.message);}finally{setLoading(false);}};
  useEffect(()=>{load();},[token]);
  async function submit(e){e.preventDefault();setBusy(true);setError('');try{
    await request('/family'+(edit?'/'+edit:''),{method:edit?'PUT':'POST',token,body:values});setValues(blank);setEdit('');await load();
  }catch(e){setError(e.message);}finally{setBusy(false);}}
  async function archive(row){setBusy(true);setError('');try{await request('/family/'+row._id+'/archive',{method:'PATCH',token,body:{archived:!row.archived}});await load();}catch(e){setError(e.message);}finally{setBusy(false);}}
  return <div className="v2-page"><header className="page-heading"><div><h1>My family</h1><p className="muted">Organize fictional parent and child schedules. Existing entries belong to Myself.</p></div></header>
  {error&&<div className="error-box" role="alert">{error}</div>}
  <div className="v2-columns"><section className="panel v2-panel"><h2>{edit?'Edit profile':'Add family member'}</h2>
    <form onSubmit={submit}><div className="field"><label htmlFor="family-name">Sample profile name</label><input id="family-name" required maxLength={80} value={values.name} onChange={e=>setValues(v=>({...v,name:e.target.value}))} placeholder="Father / Child 1"/></div>
    <div className="field"><label htmlFor="relationship">Relationship</label><select id="relationship" value={values.relationship} onChange={e=>setValues(v=>({...v,relationship:e.target.value}))}>{['Father','Mother','Child','Other'].map(r=><option key={r}>{r}</option>)}</select></div>
    {!edit&&<label className="check"><input type="checkbox" required checked={values.permissionConfirmed} onChange={e=>setValues(v=>({...v,permissionConfirmed:e.target.checked}))}/> I am authorized to manage this sample profile.</label>}
    <div className="form-actions">{edit&&<button type="button" className="secondary" onClick={()=>{setEdit('');setValues(blank);}}>Cancel</button>}<button className="primary" disabled={busy}>{busy?'Saving…':edit?'Save profile':'Add profile'}</button></div></form>
  </section><section className="panel v2-panel"><h2>Family profiles</h2>
    <div className="v2-row"><div className="v2-avatar">M</div><div className="v2-grow"><strong>Myself</strong><small>Default personal profile</small></div><span className="v2-tag">Active</span></div>
    {loading?<p>Loading…</p>:rows.map(row=><div key={row._id} className="v2-row"><div className="v2-avatar">{row.name.slice(0,1).toUpperCase()}</div><div className="v2-grow"><strong>{row.name}</strong><small>{row.relationship} · {row.archived?'Archived':'Active'}</small></div><div className="actions"><button disabled={busy} className="small-button" onClick={()=>{setEdit(row._id);setValues({name:row.name,relationship:row.relationship,permissionConfirmed:true});}}>Edit</button><button disabled={busy} className="small-button" onClick={()=>archive(row)}>{row.archived?'Restore':'Archive'}</button></div></div>)}
    <p className="muted">Archiving preserves recorded history and pauses new reminders for that profile.</p>
  </section></div></div>;
}
