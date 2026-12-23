import test from 'node:test';
import assert from 'node:assert/strict';
import {totals,profilesWithProgress,withinPeriod,medicineProgress,seriesProgress} from './progress.js';
const now=new Date('2026-12-23T10:10:00+05:30');
const item=(props={})=>({date:'2026-12-23',time:'10:00',medicineName:'Sample A',dosage:'Demo unit',familyMemberId:'father',status:'Pending',...props});
const members=[{_id:'father',name:'Father'},{_id:'mother',name:'Mother'},{_id:'archived',name:'Archived',archived:true}];
test('empty, complete, incomplete, upcoming, due, missed counts',()=>{
 assert.equal(totals([],now).status,'No entries');
 assert.equal(totals([item({status:'Taken'})],now).status,'Completed');
 const s=totals([item(),item({time:'09:00'}),item({time:'11:00'}),item({status:'Taken'})],now);
 assert.deepEqual([s.total,s.taken,s.remaining,s.due,s.missed,s.upcoming,s.percent],[4,1,3,1,1,1,25]);
 assert.equal(totals(Array.from({length:201},(_,i)=>item({status:i?'Taken':'Pending'})),now).percent,99);
});
test('each member is independent, zero records not falsely complete, archived omitted from today',()=>{
 const rows=[item({status:'Taken'}),item({familyMemberId:'mother'}),item({familyMemberId:'archived'})];
 const result=profilesWithProgress(rows,members,now,false);
 assert.deepEqual(result.map(x=>[x.name,x.status]),[['Myself','No entries'],['Father','Completed'],['Mother','Incomplete']]);
 assert.equal(profilesWithProgress(rows,members,now,true).at(-1).name,'Archived');
});
test('custom date range includes both endpoints and medicine summaries distinguish people',()=>{
 const rows=[item({date:'2026-12-19'}),item(),item({date:'2026-12-24'}),item({familyMemberId:'mother'})];
 const chosen=withinPeriod(rows,'2026-12-19','2026-12-23');
 assert.equal(chosen.length,3);assert.equal(medicineProgress(chosen,now).length,2);
 assert.equal(withinPeriod(rows,'2026-12-24','2026-12-23').length,0);
});
test('series groups by ID, retains original planned count and flags removed entries',()=>{
 const metadata={seriesId:'one',seriesStart:'2026-12-21',seriesEnd:'2026-12-23',seriesTotal:3,seriesFrequency:'daily'};
 const taken=item({...metadata,date:'2026-12-21',status:'Taken'});
 const series=seriesProgress([taken,item({...metadata,date:'2026-12-22',status:'Taken'}),item()],now);
 assert.equal(series.length,1);assert.equal(series[0].removed,1);assert.equal(series[0].percent,66);
 assert.equal(series[0].status,'In progress');assert.deepEqual([series[0].calendarDays,series[0].elapsedDays,series[0].daysLeft],[3,3,0]);
 assert.equal(seriesProgress([taken,item({...metadata,date:'2026-12-22',status:'Taken'}),item({...metadata,status:'Taken'})],now)[0].status,'Completed');
 assert.equal(seriesProgress([taken],new Date('2026-12-24T10:00:00+05:30'))[0].status,'Ended · incomplete');
 assert.equal(seriesProgress([item({...metadata,seriesId:'two',seriesStart:'2027-01-01',seriesEnd:'2027-01-03',date:'2027-01-01'})],now)[0].status,'Not started');
});
