import React,{useEffect,useState} from 'react';
import { Link,useNavigate,useParams } from 'react-router-dom';
import Field from '../components/Field.jsx';
import {request} from '../utils/api.js';
import {localDate,localTime} from '../utils/reminders.js';
import {validateMedicine} from '../utils/validation.js';
const initial=()=>({medicineName:'',dosage:'',date:localDate(),time:localTime(),notes:''});
export default function MedicineForm({token,edit=false}) {
  const {id}=useParams();
  const navigate=useNavigate();
  const [values,setValues]=useState(initial);
  const [status,setStatus]=useState('Pending');
  const [errors,setErrors]=useState({});
  const [message,setMessage]=useState('');
  const [loading,setLoading]=useState(edit);
  const [loadFailed,setLoadFailed]=useState(false);
  const [saving,setSaving]=useState(false);
  useEffect(()=>{
    if(!edit)return;
    const controller=new AbortController();
    setLoading(true);setLoadFailed(false);
    (async()=>{try{const data=await request('/medicines/'+id,{token,signal:controller.signal});if(!controller.signal.aborted){setValues({medicineName:data.medicineName,dosage:data.dosage,date:data.date,time:data.time,notes:data.notes});setStatus(data.status);}}
    catch(err){if(!controller.signal.aborted){setMessage(err.message);setLoadFailed(true);}}
    finally{if(!controller.signal.aborted)setLoading(false);}})();
    return ()=>controller.abort();
  },[edit,id,token]);
  const change=e=>{setValues(v=>({...v,[e.target.name]:e.target.value}));setErrors(v=>({...v,[e.target.name]:undefined}));};
  async function submit(e){
    e.preventDefault();const found=validateMedicine(values);setErrors(found);if(Object.keys(found).length)return;
    setSaving(true);setMessage('');
    try{await request(edit?'/medicines/'+id:'/medicines',{method:edit?'PUT':'POST',body:values,token});navigate('/dashboard',{replace:true,state:{notice:edit?'Medicine updated.':'Medicine added. Use Choose date or All dates to view other days.'}});}
    catch(err){setMessage(err.message);}
    finally{setSaving(false);}
  }
  return <div className="form-page"><Link className="back" to="/dashboard">← Back to dashboard</Link>
    <header className="page-heading"><div><h1>{edit?'Edit medicine':'Add medicine'}</h1><p className="muted">{edit?'Update a fictional schedule.':'Create a new fictional medicine reminder.'}</p></div></header>
    <section className="panel form-panel"><div className="form-intro"><h2>Medicine details</h2><p className="muted">All fields are required except notes.</p></div>
    {message&&<div className="error-box" role="alert">{message}</div>}
    {loading?<div className="empty">Loading medicine…</div>:loadFailed?<Link className="secondary" to="/dashboard">Return to dashboard</Link>:<form noValidate onSubmit={submit}>
    <Field name="medicineName" label="Medicine name" error={errors.medicineName}><input required value={values.medicineName} onChange={change} maxLength={100} placeholder="Sample A"/></Field>
    <Field name="dosage" label="Dosage" error={errors.dosage} hint="Use sample values only, not real treatment instructions."><input required value={values.dosage} onChange={change} maxLength={80} placeholder="1 demo unit"/></Field>
    <div className="two-fields"><Field name="date" label="Date" error={errors.date}><input required type="date" value={values.date} onChange={change}/></Field><Field name="time" label="Time" error={errors.time}><input required type="time" value={values.time} onChange={change}/></Field></div>
    <Field name="notes" label="Notes (optional)" error={errors.notes} hint={values.notes.length+'/500 characters'}><textarea rows={4} value={values.notes} onChange={change} maxLength={500} placeholder="Fictional reminder note"/></Field>
    <div className="form-state">Status <strong>{status}</strong><small>{edit?'Editing does not change whether the entry was marked Taken.':'New medicines start as Pending.'}</small></div>
    <div className="form-actions"><Link to="/dashboard" className="secondary">Cancel</Link><button className="primary" disabled={saving}>{saving?'Saving…':edit?'Save changes':'Add medicine'}</button></div>
    </form>}</section><p className="form-help">Reminders appear inside the application only. This learning project is not intended for medical decisions.</p></div>;
}
