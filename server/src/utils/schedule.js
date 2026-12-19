import {httpError,isDateOnly} from './validation.js';
export function monthBounds(value) {
  if(typeof value!=='string'||!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)||!isDateOnly(value+'-01'))throw httpError(400,'Invalid month (YYYY-MM).');
  const start=new Date(value+'-01T00:00:00Z'),end=new Date(start);
  end.setUTCMonth(end.getUTCMonth()+1);
  return {$gte:start,$lt:end};
}
export function repeatDates(start,end,frequency) {
  if(!isDateOnly(start)||!isDateOnly(end)||!['daily','weekly'].includes(frequency))throw httpError(400,'Invalid recurring schedule.');
  const first=new Date(start+'T00:00:00Z').getTime(),last=new Date(end+'T00:00:00Z').getTime();
  if(last<first||last-first>89*86400000)throw httpError(400,'Recurring schedule must span 1–90 calendar days.');
  const step=(frequency==='daily'?1:7)*86400000;
  const dates=[];for(let t=first;t<=last;t+=step)dates.push(new Date(t));
  return dates;
}
// Fixed India demo timezone. Interpret date-only fields as Asia/Kolkata wall-clock time.
export function scheduledAt(date,time) {
  return new Date(date.toISOString().slice(0,10)+'T'+time+':00+05:30');
}
export function reminderEvent(m,now=new Date()) {
  if(m.status==='Taken')return null;
  const minutes=(now-scheduledAt(m.date,m.time))/60000;
  return minutes<0||minutes>=1440?null:minutes<15?'due':'unconfirmed';
}
