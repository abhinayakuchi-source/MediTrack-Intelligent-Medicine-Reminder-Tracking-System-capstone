import React from 'react';
import { profilesWithProgress } from '../utils/progress.js';

export function ProgressBar({ value, label }) {
  return <div className="v2-bar" role="progressbar" aria-label={label}
    aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
    <span style={{width:value+'%'}}/>
  </div>;
}
export function CompletionTag({status}) {
  const tone=status==='Completed'?'complete':status==='No entries'?'empty':'pending';
  return <span className={'v3-status v3-'+tone}>{status}</span>;
}
export default function FamilyProgress({ items, members, now, range }) {
  const groups=profilesWithProgress(items,members,now);
  return <section className="panel v2-analytics v3-section">
    <div className="v3-section-header"><div><h2>Family completion overview</h2><p className="muted">{range} · All profiles, independent of the member filter</p></div></div>
    <div className="v3-family-grid">
      {groups.map(p=><article key={p._id||'self'} className="v3-profile-card">
        <div className="v3-card-head"><div className="v2-avatar" aria-hidden="true">{p.name.slice(0,1).toUpperCase()}</div><div className="v2-grow"><strong>{p.name}</strong><small>{p.relationship}{p.archived?' · Archived':''}</small></div><CompletionTag status={p.status}/></div>
        <div className="v3-progress-label"><strong>{p.taken}/{p.total} taken</strong><span>{p.total?p.percent+'%':'—'}</span></div>
        <ProgressBar value={p.percent} label={p.name+' completion'}/>
        <div className="v3-stat-line"><span>{p.remaining} remaining</span><span>{p.due} due now</span><span>{p.missed} missed</span></div>
      </article>)}
    </div>
  </section>;
}
