import React,{useState,useEffect} from 'react';
import {request} from '../utils/api.js';
import { NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand.jsx';
export default function Layout({user,token,onLogout,children}) {
  const location=useLocation();
  const [unread,setUnread]=useState(0);
  useEffect(()=>{
    let alive=true;
    const refresh=async()=>{try{await request('/notifications/refresh',{method:'POST',token});const rows=await request('/notifications',{token});if(alive&&Array.isArray(rows))setUnread(rows.filter(n=>!n.read).length);}catch{/* Notification page shows retryable errors. */}};
    refresh();const timer=setInterval(refresh,60000);return()=>{alive=false;clearInterval(timer);};
  },[token,location.key]);
  return <div className="app">
    <aside className="sidebar">
      <Brand/>
      <nav aria-label="Main navigation">
        <NavLink to="/dashboard" className={({isActive})=>isActive?'nav active':'nav'}><span aria-hidden="true">▦</span> Dashboard</NavLink>
        <NavLink to="/medicines/new" className={({isActive})=>isActive?'nav active':'nav'}><span aria-hidden="true">＋</span> Add medicine</NavLink>
        <NavLink to="/family" className={({isActive})=>isActive?'nav active':'nav'}><span aria-hidden="true">◎</span> My family</NavLink>
        <NavLink to="/completion" className={({isActive})=>isActive?'nav active':'nav'}><span aria-hidden="true">✓</span> Completion history</NavLink>
        <NavLink to="/notifications" className={({isActive})=>isActive?'nav active':'nav'}><span aria-hidden="true">◷</span> Notifications {unread>0&&<span className="v2-unread-count">{unread}</span>}</NavLink>
        <NavLink to="/inventory" className={({isActive})=>isActive?'nav active':'nav'}><span aria-hidden="true">▤</span> Refill &amp; stock</NavLink>
      </nav>
      <div className="sidebar-bottom"><div className="demo-note"><strong>Learning project</strong><p>Use fictional sample data only. Not a medical product.</p></div><div className="profile"><span className="avatar">{user.name.slice(0,1).toUpperCase()}</span><div className="profile-text"><strong>{user.name}</strong><small>Student demo</small></div></div><button className="logout" onClick={onLogout}>Sign out <span aria-hidden="true">↗</span></button></div>
    </aside>
    <main className="main"><div className="topbar"><span>{location.pathname==='/dashboard'?'Overview':'Medicine management'}</span><span className="local-clock">IST schedule</span></div><div className="content">{children}</div><footer>Educational application · Use sample data only</footer></main>
  </div>;
}
