import test from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../src/app.js';
import {installMemoryModels} from './memoryModels.js';

test('V3 series metadata belongs to owner, persists when marked taken, and handles edits/deletion',async()=>{
 installMemoryModels();
 process.env.JWT_SECRET='test-only-secret-never-use-in-production-v3';
 const server=createApp().listen(0,'127.0.0.1');
 await new Promise(r=>server.once('listening',r));
 const base='http://127.0.0.1:'+server.address().port+'/api';
 async function call(method,path,body,token,expected) {
  const res=await fetch(base+path,{method,headers:{...(body!=null?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(body!=null?{body:JSON.stringify(body)}:{})});
  const value=res.status===204?null:await res.json();
  assert.equal(res.status,expected,method+' '+path+' '+JSON.stringify(value));
  return value;
 }
 try {
  const a=await call('POST','/auth/register',{name:'Sample A',email:'v3-a@example.test',password:'ExampleOnly!123'},null,201);
  const b=await call('POST','/auth/register',{name:'Sample B',email:'v3-b@example.test',password:'ExampleOnly!123'},null,201);
  const dad=await call('POST','/family',{name:'Father',relationship:'Father',permissionConfirmed:true},a.token,201);
  const seed={medicineName:'Sample A',dosage:'Demo unit',date:'2027-01-01',time:'10:00',notes:'',familyMemberId:dad._id};
  const first=await call('POST','/medicines/series',{...seed,endDate:'2027-01-03',frequency:'daily'},a.token,201);
  assert.equal(first.created,3);assert.ok(first.first.seriesId);assert.equal(first.first.seriesTotal,3);
  let entries=await call('GET','/medicines',null,a.token,200);
  assert.equal(entries.length,3);assert.ok(entries.every(e=>e.seriesId===first.first.seriesId&&e.seriesStart==='2027-01-01'&&e.seriesEnd==='2027-01-03'));
  assert.equal((await call('GET','/medicines',null,b.token,200)).length,0);
  await call('PATCH','/medicines/'+entries[0]._id+'/taken',{},b.token,404);
  const taken=await call('PATCH','/medicines/'+entries[0]._id+'/taken',{},a.token,200);
  assert.equal(taken.status,'Taken');assert.equal(taken.seriesId,first.first.seriesId);
  const moved=await call('PUT','/medicines/'+entries[1]._id,{...seed,date:'2027-01-02',familyMemberId:null},a.token,200);
  assert.equal(moved.seriesId,undefined);
  await call('DELETE','/medicines/'+entries[2]._id,null,a.token,204);
  entries=await call('GET','/medicines',null,a.token,200);
  const remaining=entries.filter(e=>e.seriesId===first.first.seriesId);
  assert.equal(remaining.length,1);assert.equal(remaining[0].seriesTotal,3);
  const ordinary=await call('POST','/medicines',{...seed,seriesId:first.first.seriesId,seriesTotal:1},a.token,201);
  assert.equal(ordinary.seriesId,undefined);
 } finally {await new Promise(r=>server.close(r));}
});
