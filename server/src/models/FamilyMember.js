import mongoose from 'mongoose';
const schema=new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,immutable:true,index:true},
  name:{type:String,required:true,trim:true,minlength:1,maxlength:80},
  relationship:{type:String,enum:['Father','Mother','Child','Other'],required:true},
  archived:{type:Boolean,default:false}
},{timestamps:true});
export default mongoose.model('FamilyMember',schema);
