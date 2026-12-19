import React,{useState,useEffect} from 'react';
import {request} from '../utils/api.js';
import {memberName} from '../utils/family.js';
const blank={name:'',remaining:'',threshold:'',familyMemberId:''};
export default function InventoryPage({token}){
  const [rows,setRows]=useState([]),[members,setMembers]=useState([]),[values,setValues]=useState(blank),[edit,setEdit]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
  async function load(){try{const [items,family]=await Promise.all([request('/inventory',{token}),request('/family',{token})]);setRows(items);setMembers(family);}catch(e){setError(e.message);}}
  useEffect(()=>{load();},[token]);
  const change=e=>setValues(v=>({...v,[e.target.name]:e.target.value}));
  async function submit(e){e.preventDefault();setBusy(true);setError('');try{
    await request('/inventory'+(edit?'/'+edit:''),{method:edit?'PUT':'POST',token,body:{...values,remaining:Number(values.remaining),threshold:Number(values.threshold)}});
    setEdit('');setValues(blank);await load();
  }catch(e){setError(e.message);}finally{setBusy(false);}}
  async function remove(row){if(!window.confirm('Delete this sample inventory record?'))return;setBusy(true);try{await request('/inventory/'+row._id,{method:'DELETE',token});await load();}catch(e){setError(e.message);}finally{setBusy(false);}}
  return <div className="v2-page"><header className="page-heading"><div><h1>Refill and stock</h1><p className="muted">Manually manage sample stock counts. No treatment or dosage calculations.</p></div></header>{error&&<div className="error-box" role="alert">{error}</div>}
  <div className="v2-columns"><section className="panel v2-panel"><h2>{edit?'Update stock':'Add stock item'}</h2><form onSubmit={submit}>
  <div className="field"><label htmlFor="stock-name">Sample item</label><input id="stock-name" name="name" value={values.name} onChange={change} required maxLength={100}/></div>
  <div className="field"><label htmlFor="stock-member">Family member</label><select id="stock-member" name="familyMemberId" value={values.familyMemberId} onChange={change}><option value="">Myself</option>{members.filter(m=>!m.archived||m._id===values.familyMemberId).map(m=><option value={m._id} key={m._id}>{m.name}</option>)}</select></div>
  <div className="field"><label htmlFor="remaining">Remaining units</label><input id="remaining" name="remaining" type="number" min="0" max="100000" step="1" required value={values.remaining} onChange={change}/></div>
  <div className="field"><label htmlFor="threshold">Low-stock threshold</label><input id="threshold" name="threshold" type="number" min="0" max="100000" step="1" required value={values.threshold} onChange={change}/></div>
  <div className="form-actions">{edit&&<button type="button" className="secondary" onClick={()=>{setEdit('');setValues(blank);}}>Cancel</button>}<button className="primary" disabled={busy}>Save stock</button></div></form></section>
  <section className="panel v2-panel"><h2>{rows.filter(r=>r.low).length} low stock</h2>
  {rows.length===0?<p className="muted">No sample stock items yet.</p>:rows.map(r=><div className="v2-row" key={r._id}><div className="v2-grow"><strong>{r.name}</strong><small>{memberName(r.familyMemberId,members)} · {r.remaining} units</small>{r.low&&<span className="v2-low">Low stock · review refill</span>}</div><div className="actions"><button className="small-button" disabled={busy} onClick={()=>{setEdit(r._id);setValues({name:r.name,remaining:String(r.remaining),threshold:String(r.threshold),familyMemberId:r.familyMemberId||''});}}>Edit</button><button className="small-button danger" disabled={busy} onClick={()=>remove(r)}>Delete</button></div></div>)}
  </section></div></div>
}
