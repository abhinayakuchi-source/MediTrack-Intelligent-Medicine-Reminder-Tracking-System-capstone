// Test-only memory persistence. Model documents still undergo Mongoose schema validation.
import mongoose from 'mongoose';
import User from '../src/models/User.js';
import Medicine from '../src/models/Medicine.js';
import FamilyMember from '../src/models/FamilyMember.js';
import Notification from '../src/models/Notification.js';
import Inventory from '../src/models/Inventory.js';
const same=(a,b)=>a instanceof Date&&b instanceof Date?a.getTime()===b.getTime():a==null&&b==null?true:String(a)===String(b);
const comparable=x=>x instanceof Date?x.getTime():x;
export function installMemoryModels(){
  const users=[],meds=[],profiles=[],notes=[],inventory=[];
  const matches=(doc,filter)=>Object.entries(filter).every(([k,v])=>{
    if(k==='$or')return v.some(f=>matches(doc,f));
    const actual=doc.get(k);
    if(v&&typeof v==='object'&&!(v instanceof Date)&&!(v instanceof mongoose.Types.ObjectId)&&Object.keys(v).some(x=>x.startsWith('$'))){
      return Object.entries(v).every(([op,value])=>op==='$exists'?(actual!==undefined)===value:op==='$gte'?comparable(actual)>=comparable(value):op==='$lte'?comparable(actual)<=comparable(value):op==='$gt'?comparable(actual)>comparable(value):op==='$lt'?comparable(actual)<comparable(value):op==='$in'?value.some(x=>same(actual,x)):false);
    }
    return same(actual,v);
  });
  const add=async(Model,array,body)=>{const doc=new Model(body);await doc.validate();array.push(doc);return doc;};
  function query(get){
    let order={},max=Infinity;
    const resolve=()=>{const v=get();if(!Array.isArray(v))return v;return v.sort((a,b)=>{for(const [key,dir] of Object.entries(order)){const x=comparable(a.get(key)),y=comparable(b.get(key));if(x<y)return -dir;if(x>y)return dir;}return 0;}).slice(0,max);};
    return {sort(o){order=o;return this;},limit(n){max=n;return this;},select(){return this;},then(a,b){return Promise.resolve().then(resolve).then(a,b);},async *cursor(){yield* resolve();}};
  }
  function setup(Model,array){
    Model.exists=async filter=>array.find(d=>matches(d,filter))||null;
    Model.create=body=>add(Model,array,body);
    Model.insertMany=async bodies=>Promise.all(bodies.map(body=>add(Model,array,body)));
    Model.find=filter=>query(()=>array.filter(d=>matches(d,filter)));
    Model.findOne=filter=>query(()=>array.find(d=>matches(d,filter))||null);
    Model.findOneAndUpdate=async(filter,update,opts={})=>{
      let doc=array.find(d=>matches(d,filter));
      if(!doc&&opts.upsert)doc=await add(Model,array,update.$setOnInsert||{});
      if(!doc)return null;
      doc.set(update.$set||{});
      for(const k of Object.keys(update.$unset||{}))doc.set(k,undefined);
      for(const [k,v] of Object.entries(update.$inc||{}))doc.set(k,(doc.get(k)||0)+v);
      await doc.validate();return doc;
    };
    Model.updateOne=async(filter,update)=>({modifiedCount:await Model.findOneAndUpdate(filter,update)?1:0});
    Model.findOneAndDelete=async filter=>{const i=array.findIndex(d=>matches(d,filter));return i<0?null:array.splice(i,1)[0];};
  }
  [[User,users],[Medicine,meds],[FamilyMember,profiles],[Notification,notes],[Inventory,inventory]].forEach(([M,a])=>setup(M,a));
  return {users,meds,profiles,notes,inventory,addUser:body=>add(User,users,body),addMedicine:body=>add(Medicine,meds,body),id:()=>new mongoose.Types.ObjectId()};
}
