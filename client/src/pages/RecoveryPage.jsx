import React,{useEffect,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import Brand from '../components/Brand.jsx';
import {request} from '../utils/api.js';
export default function RecoveryPage({reset=false}){
  const location=useLocation();
  const [token]=useState(()=>new URLSearchParams(location.hash.slice(1)).get('token')||'');
  const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[confirm,setConfirm]=useState('');
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
  useEffect(()=>{if(reset&&token)window.history.replaceState(window.history.state,'',window.location.pathname);},[reset,token]);
  async function submit(e){e.preventDefault();if(busy)return;setError('');
    if(reset&&password!==confirm){setError('Passwords must match.');return;}
    setBusy(true);
    try {
      const data=await request('/auth/'+(reset?'reset-password':'forgot-password'),{method:'POST',body:reset?{token,password}:{email}});
      setMessage(data.message);setPassword('');setConfirm('');
    }catch(err){setError(err.message);}finally{setBusy(false);}
  }
  return <main className="auth-shell"><section className="auth-story"><Brand/><div className="story-body"><h1>Recover your<br/>workspace.</h1><p>Secure password recovery for your family dashboard.</p></div><p className="story-disclaimer">Educational demo. Use fictional schedules.</p></section>
  <section className="auth-main"><div className="auth-card"><div className="mobile-brand"><Brand/></div><h2>{reset?'Reset password':'Forgot password?'}</h2><p className="muted">{reset?'Choose a new password.':'Enter your account email to request a temporary reset link.'}</p>
  {error&&<div role="alert" className="error-box">{error}</div>}{message&&<div role="status" className="notice">{message}</div>}
  {!message&&(reset&&!token?<div className="error-box">This link is missing its reset token. Request a new link.</div>:<form onSubmit={submit}>
    {reset?<><div className="field"><label htmlFor="new-password">New password</label><input id="new-password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></div><div className="field"><label htmlFor="confirm-password">Confirm password</label><input id="confirm-password" type="password" autoComplete="new-password" required value={confirm} onChange={e=>setConfirm(e.target.value)}/></div></>:<div className="field"><label htmlFor="recovery-email">Email address</label><input id="recovery-email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></div>}
    <button className="primary full" disabled={busy}>{busy?'Please wait…':reset?'Reset password':'Send reset link'}</button>
  </form>)}
  <p className="auth-switch"><Link to="/login">Back to sign in</Link>{reset&&<> · <Link to="/forgot-password">Request a new link</Link></>}</p>
  </div></section></main>
}
