import test from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../src/app.js';
import {installMemoryModels} from './memoryModels.js';
import {monthBounds,repeatDates,reminderEvent} from '../src/utils/schedule.js';
import {newResetToken,hashResetToken} from '../src/controllers/recoveryController.js';

test('month boundaries include December and leap February',()=>{
  assert.equal(monthBounds('2026-12').$lt.toISOString(),'2027-01-01T00:00:00.000Z');
  assert.equal(monthBounds('2024-02').$lt.toISOString(),'2024-03-01T00:00:00.000Z');
  assert.throws(()=>monthBounds('2026-13'),{status:400});
});
test('recurring dates include ending date without exceeding limit',()=>{
  assert.equal(repeatDates('2026-12-17','2026-12-19','daily').length,3);
  assert.equal(repeatDates('2026-12-17','2026-12-31','weekly').length,3);
  assert.throws(()=>repeatDates('2026-01-01','2026-12-31','daily'),{status:400});
});
test('IST schedule: due, unconfirmed, Taken and 24h cutoff',()=>{
  const m={date:new Date('2026-12-17'),time:'10:00',status:'Pending'};
  assert.equal(reminderEvent(m,new Date('2026-12-17T10:00:00+05:30')),'due');
  assert.equal(reminderEvent(m,new Date('2026-12-17T10:15:00+05:30')),'unconfirmed');
  assert.equal(reminderEvent(m,new Date('2026-12-18T10:00:00+05:30')),null);
  assert.equal(reminderEvent({...m,status:'Taken'},new Date('2026-12-17T10:00:00+05:30')),null);
});
test('reset tokens are random, hashed and limited to 15 minutes',()=>{
  const now=new Date(),a=newResetToken(now),b=newResetToken(now);
  assert.notEqual(a.token,b.token);assert.notEqual(a.hash,a.token);assert.equal(hashResetToken(a.token),a.hash);assert.equal(+a.expires-+now,900000);
});
test('v2 HTTP contract: family ownership, monthly filters, recurrence, inventory, notifications, reset and old token invalidation',async()=>{
  const mem=installMemoryModels();
  process.env.JWT_SECRET='test-only-secret-never-use-in-production';
  // No real mail is sent. Mock only the email provider.
  process.env.BREVO_API_KEY='test-placeholder';process.env.BREVO_FROM_EMAIL='sender@example.test';process.env.APP_BASE_URL='http://localhost:5173';
  const nativeFetch=globalThis.fetch;
  let delivered=[];
  globalThis.fetch=async(url,options)=>{
    if(String(url)==='https://api.brevo.com/v3/smtp/email'){
      delivered.push(JSON.parse(options.body));return new Response('{}',{status:201});
    }
    return nativeFetch(url,options);
  };
  const server=createApp().listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
  const base='http://127.0.0.1:'+server.address().port+'/api';
  async function call(method,path,body,token,expected){
    const r=await nativeFetch(base+path,{method,headers:{...(body!=null?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(body!=null?{body:JSON.stringify(body)}:{})});
    const data=r.status===204?null:await r.json();assert.equal(r.status,expected,method+' '+path+' '+JSON.stringify(data));return data;
  }
  try{
    const a=await call('POST','/auth/register',{name:'Demo A',email:'a@example.test',password:'TestOnly!2026'},null,201);
    const b=await call('POST','/auth/register',{name:'Demo B',email:'b@example.test',password:'TestOnly!2026'},null,201);
    await call('POST','/family',{name:'Father',relationship:'Father'},a.token,400);
    const dad=await call('POST','/family',{name:'Father',relationship:'Father',permissionConfirmed:true},a.token,201);
    const mom=await call('POST','/family',{name:'Mother',relationship:'Mother',permissionConfirmed:true},a.token,201);
    assert.equal((await call('GET','/family',null,b.token,200)).length,0);
    await call('PUT','/family/'+dad._id,{name:'Other',relationship:'Other'},b.token,404);
    const draft={medicineName:'Sample A',dosage:'Demo unit',notes:'',date:'2026-12-17',time:'10:00',familyMemberId:dad._id};
    await call('POST','/medicines',draft,b.token,404);
    const m=await call('POST','/medicines',draft,a.token,201);
    await call('POST','/medicines',{...draft,familyMemberId:mom._id,date:'2026-11-17'},a.token,201);
    assert.equal((await call('GET','/medicines?month=2026-12',null,a.token,200)).length,1);
    assert.equal((await call('GET','/medicines?month=2026-12&member='+dad._id,null,a.token,200))[0]._id,m._id);
    assert.equal((await call('GET','/medicines?month=2026-12&member='+mom._id,null,a.token,200)).length,0);
    const series=await call('POST','/medicines/series',{...draft,date:'2027-01-01',endDate:'2027-01-03',frequency:'daily'},a.token,201);assert.equal(series.created,3);
    await call('PATCH','/family/'+dad._id+'/archive',{archived:true},a.token,200);
    await call('POST','/medicines',draft,a.token,404);
    assert.equal((await call('GET','/medicines?member='+dad._id,null,a.token,200)).length,4);
    await call('PATCH','/family/'+dad._id+'/archive',{archived:false},a.token,200);
    const stock=await call('POST','/inventory',{name:'Sample stock',remaining:2,threshold:3,familyMemberId:dad._id},a.token,201);assert.equal(stock.low,true);
    await call('DELETE','/inventory/'+stock._id,null,b.token,404);
    await call('PUT','/inventory/'+stock._id,{name:'Sample stock',remaining:8,threshold:3,familyMemberId:dad._id},a.token,200);
    const {scanReminders}=await import('../src/utils/notifications.js');
    const now=new Date('2026-12-17T10:01:00+05:30');
    const owner=mem.meds.find(x=>String(x._id)===m._id);owner.emailReminder=true;
    await scanReminders({user:a.user.id,deliverEmail:true,now});await scanReminders({user:a.user.id,deliverEmail:true,now});
    const notifications=await call('GET','/notifications',null,a.token,200);assert.equal(notifications.length,1);assert.equal(notifications[0].emailStatus,'sent');assert.equal(delivered.length,1);
    assert.equal((await call('GET','/notifications',null,b.token,200)).length,0);
    await call('PATCH','/notifications/'+notifications[0]._id+'/read',{},b.token,404);
    await call('PATCH','/notifications/'+notifications[0]._id+'/read',{},a.token,200);
    const absent=await call('POST','/auth/forgot-password',{email:'not-found@example.test'},null,202);
    const present=await call('POST','/auth/forgot-password',{email:'a@example.test'},null,202);assert.deepEqual(absent,present);
    for(let i=0;i<20&&delivered.length<2;i++)await new Promise(r=>setTimeout(r,10));assert.equal(delivered.length,2);
    const token=/token=([a-f0-9]{64})/.exec(delivered[1].textContent)[1];assert.notEqual(mem.users[0].resetTokenHash,token);
    await call('POST','/auth/reset-password',{token,password:'NewPassword!2026'},null,200);
    await call('POST','/auth/reset-password',{token,password:'NewPassword!2026'},null,400);
    await call('GET','/medicines',null,a.token,401);
    await call('POST','/auth/login',{email:'a@example.test',password:'TestOnly!2026'},null,401);
    const next=await call('POST','/auth/login',{email:'a@example.test',password:'NewPassword!2026'},null,200);
    assert.ok(next.token);
    await call('GET','/openapi.json',null,null,200);
  }finally{globalThis.fetch=nativeFetch;await new Promise(r=>server.close(r));}
});
