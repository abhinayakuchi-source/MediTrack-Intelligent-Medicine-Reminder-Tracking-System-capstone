import React,{useEffect,useState} from 'react';
import { Link,useNavigate,useParams } from 'react-router-dom';
import Field from '../components/Field.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import {request} from '../utils/api.js';
import {localDate,localTime,reminderLabel} from '../utils/reminders.js';
import {validateMedicine} from '../utils/validation.js';
const initial=()=>({medicineName:'',dosage:'',date:localDate(),time:localTime(),notes:'',familyMemberId:'',emailReminder:false,frequency:'once',endDate:localDate()});
export default function MedicineForm({token,edit=false}) {
  const {id}=useParams();
  const navigate=useNavigate();
  const [values,setValues]=useState(initial);
  const [members,setMembers]=useState([]);
  const [familyError,setFamilyError]=useState('');
  useEffect(()=>{let alive=true;request('/family',{token}).then(data=>{if(alive)setMembers(data);}).catch(e=>{if(alive)setFamilyError(e.message);});return()=>{alive=false;};},[token]);
  const [status,setStatus]=useState('Pending');
  const [errors,setErrors]=useState({});
  const [message,setMessage]=useState('');
  const [loading,setLoading]=useState(edit);
  const [loadFailed,setLoadFailed]=useState(false);
  const [saving,setSaving]=useState(false);
  const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{
    const timer=setInterval(()=>setNow(new Date()),15000);
    return ()=>clearInterval(timer);
  },[]);
  const scheduleErrors=validateMedicine(values);
  const previewStatus=(scheduleErrors.date || scheduleErrors.time)
    ? null : reminderLabel({...values,status},now);
  useEffect(()=>{
    if(!edit)return;
    const controller=new AbortController();
    setLoading(true);setLoadFailed(false);
    (async()=>{try{const data=await request('/medicines/'+id,{token,signal:controller.signal});if(!controller.signal.aborted){setValues({medicineName:data.medicineName,dosage:data.dosage,date:data.date,time:data.time,notes:data.notes ?? '',familyMemberId:data.familyMemberId||'',emailReminder:!!data.emailReminder,frequency:'once',endDate:data.date});setStatus(data.status);}}
    catch(err){if(!controller.signal.aborted){setMessage(err.message);setLoadFailed(true);}}
    finally{if(!controller.signal.aborted)setLoading(false);}})();
    return ()=>controller.abort();
  },[edit,id,token]);
  const change=e=>{setValues(v=>({...v,[e.target.name]:e.target.type==='checkbox'?e.target.checked:e.target.value}));setErrors(v=>({...v,[e.target.name]:undefined}));};
  async function submit(e){
    e.preventDefault();if(saving)return;const found=validateMedicine(values);setErrors(found);if(Object.keys(found).length)return;
    setSaving(true);setMessage('');
    try{
      const recurring=!edit&&values.frequency!=='once';
      const response=await request(edit?'/medicines/'+id:recurring?'/medicines/series':'/medicines',{
        method:edit?'PUT':'POST',body:values,token
      });
      const saved=recurring?response.first:response;
      // Do not claim that a save succeeded if the API returned an unexpected body.
      if(!saved?._id || !saved.date) throw new Error('The server did not confirm the saved medicine. Refresh the dashboard before retrying.');
      navigate('/dashboard',{
        replace:true,
        state:{notice:edit?'Medicine updated.':recurring?response.created+' recurring entries added.':'Medicine added.',scheduleDate:saved.date,scheduleMember:saved.familyMemberId||'self'}
      });
    }
    catch(err){setMessage(err.message);}
    finally{setSaving(false);}
  }
  return <div className="form-page"><Link className="back" to="/dashboard">← Back to dashboard</Link>
    <header className="page-heading"><div><h1>{edit?'Edit medicine':'Add medicine'}</h1><p className="muted">{edit?'Update a fictional schedule.':'Create a new fictional medicine reminder.'}</p></div></header>
    <section className="panel form-panel"><div className="form-intro"><h2>Medicine details</h2><p className="muted">All fields are required except notes.</p></div>
    {message&&<div className="error-box" role="alert">{message}</div>}
    {loading?<div className="empty">Loading medicine…</div>:loadFailed?<Link className="secondary" to="/dashboard">Return to dashboard</Link>:<form noValidate onSubmit={submit}>
    {familyError&&<div className="error-box" role="alert">Family profiles could not load: {familyError}</div>}
    <Field name="familyMemberId" label="Family member" hint="Manage profiles from My family."><select value={values.familyMemberId} onChange={change}><option value="">Myself</option>{members.filter(m=>!m.archived||m._id===values.familyMemberId).map(m=><option value={m._id} key={m._id}>{m.name} ({m.relationship})</option>)}</select></Field>
    <Field name="medicineName" label="Medicine name" error={errors.medicineName}><input required value={values.medicineName} onChange={change} maxLength={100} placeholder="Sample A"/></Field>
    <Field name="dosage" label="Dosage" error={errors.dosage} hint="Use sample values only, not real treatment instructions."><input required value={values.dosage} onChange={change} maxLength={80} placeholder="1 demo unit"/></Field>
    <div className="two-fields"><Field name="date" label="Date" error={errors.date}><input required type="date" value={values.date} onChange={change}/></Field><Field name="time" label="Time" error={errors.time}><input required type="time" value={values.time} onChange={change}/></Field></div>
    {!edit&&<><Field name="frequency" label="Repeat schedule"><select value={values.frequency} onChange={change}><option value="once">One-time</option><option value="daily">Every day</option><option value="weekly">Every week</option></select></Field>{values.frequency!=='once'&&<Field name="endDate" label="Repeat until" hint="Maximum period: 90 days. Track the full repeating schedule in Completion history. Each occurrence is recorded independently."><input required type="date" min={values.date} value={values.endDate} onChange={change}/></Field>}</>}
    <label className="check"><input type="checkbox" name="emailReminder" checked={values.emailReminder} onChange={change}/> Send generic reminder email to my account (requires configured reminder job)</label>
    <Field name="notes" label="Notes (optional)" error={errors.notes} hint={values.notes.length+'/500 characters'}><textarea rows={4} value={values.notes} onChange={change} maxLength={500} placeholder="Fictional reminder note"/></Field>
    <div className="form-state">Reminder status{' '}
      {previewStatus ? <StatusBadge status={previewStatus}/> : <strong>Choose a valid date and time</strong>}
      <small>{edit?'Editing preserves completion. Other reminder labels depend on the selected date and time.':'The reminder label is calculated from the selected date and time.'}</small>
    </div>
    <div className="form-actions"><Link to="/dashboard" className="secondary">Cancel</Link><button type="submit" className="primary" disabled={saving||!!familyError}>{saving?'Saving…':edit?'Save changes':'Add medicine'}</button></div>
    </form>}</section><p className="form-help">All schedules use IST. Email requires a configured background job. This learning project is not intended for medical decisions.</p></div>;
}
