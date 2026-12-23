import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import MedicineForm from './pages/MedicineForm.jsx';
import Layout from './components/Layout.jsx';
import RecoveryPage from './pages/RecoveryPage.jsx';
import FamilyPage from './pages/FamilyPage.jsx';
import NotificationPage from './pages/NotificationPage.jsx';
import InventoryPage from './pages/InventoryPage.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import './pages/v2.css';

const STORAGE='meditrack-session';
function readSession() {
  try {
    const value=JSON.parse(sessionStorage.getItem(STORAGE));
    return value?.token && value?.user?.id ? value : null;
  } catch { return null; }
}
export default function App() {
  const [session,setSession]=useState(readSession);
  const [notice,setNotice]=useState('');
  function signIn(data) {
    sessionStorage.setItem(STORAGE,JSON.stringify(data));
    setSession(data); setNotice('');
  }
  function logout() { sessionStorage.removeItem(STORAGE); setSession(null); setNotice(''); }
  useEffect(() => {
    const expire=() => { sessionStorage.removeItem(STORAGE); setSession(null); setNotice('Your session ended. Please sign in again.'); };
    window.addEventListener('meditrack:expired',expire);
    return () => window.removeEventListener('meditrack:expired',expire);
  },[]);
  function protectedPage(element) {
    return session ? <Layout user={session.user} token={session.token} onLogout={logout}>{element}</Layout> : <Navigate to="/login" replace/>;
  }
  return <Routes>
    <Route path="/" element={<Navigate to={session?'/dashboard':'/login'} replace/>}/>
    <Route path="/login" element={session?<Navigate to="/dashboard" replace/>:<AuthPage key="login" onSuccess={signIn} notice={notice}/>}/>
    <Route path="/register" element={session?<Navigate to="/dashboard" replace/>:<AuthPage key="register" register onSuccess={signIn}/>}/>
    <Route path="/forgot-password" element={<RecoveryPage key="forgot"/>}/>
    <Route path="/reset-password" element={<RecoveryPage key="reset" reset/>}/>
    <Route path="/family" element={protectedPage(<FamilyPage token={session?.token}/>)}/>
    <Route path="/notifications" element={protectedPage(<NotificationPage token={session?.token}/>)}/>
    <Route path="/completion" element={protectedPage(<ProgressPage token={session?.token}/>)}/>
    <Route path="/inventory" element={protectedPage(<InventoryPage token={session?.token}/>)}/>
    <Route path="/dashboard" element={protectedPage(<Dashboard token={session?.token} user={session?.user}/>)}/>
    <Route path="/medicines/new" element={protectedPage(<MedicineForm key="new" token={session?.token}/>)}/>
    <Route path="/medicines/:id/edit" element={protectedPage(<MedicineForm key="edit" token={session?.token} edit/>)}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
