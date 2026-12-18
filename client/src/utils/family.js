export function memberName(id,members) {
  return id?members.find(m=>m._id===id)?.name||'Family member':'Myself';
}
export function matchMember(id,selection,members){
  if(selection==='all')return true;
  if(selection==='self')return !id;
  const profile=members.find(m=>m._id===id);
  if(selection==='parents')return ['Father','Mother'].includes(profile?.relationship);
  if(selection==='kids')return profile?.relationship==='Child';
  return id===selection;
}
export function csvCell(value){
  let safe=String(value??'');
  if(/^[\s]*[=+\-@]/.test(safe)||/^[\t\r\n]/.test(safe))safe="'"+safe;
  return '"'+safe.replace(/"/g,'""')+'"';
}
export function exportSchedules(items,members){
  const csv=[['Family member','Medicine','Date (IST)','Time (IST)','Status'],...items.map(m=>[memberName(m.familyMemberId,members),m.medicineName,m.date,m.time,m.label||m.status])].map(row=>row.map(csvCell).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='meditrack-selected-schedules.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),500);
}
