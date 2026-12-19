import mongoose from 'mongoose';
const schema=new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
  medicine:{type:mongoose.Schema.Types.ObjectId,ref:'Medicine',required:true},
  scheduleKey:{type:String,required:true},
  event:{type:String,enum:['due','unconfirmed'],required:true},
  read:{type:Boolean,default:false},
  emailStatus:{type:String,enum:['pending','attempting','sent','failed','off'],default:'pending'}
},{timestamps:true});
schema.index({user:1,medicine:1,scheduleKey:1,event:1},{unique:true});
schema.index({user:1,createdAt:-1});
export default mongoose.model('Notification',schema);
