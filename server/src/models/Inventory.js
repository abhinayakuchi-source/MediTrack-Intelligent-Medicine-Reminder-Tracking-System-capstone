import mongoose from 'mongoose';
const wholeNumber={type:Number,required:true,min:0,max:100000,validate:Number.isInteger};
const schema=new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,immutable:true,index:true},
  familyMemberId:{type:mongoose.Schema.Types.ObjectId,ref:'FamilyMember',default:null},
  name:{type:String,required:true,trim:true,maxlength:100},
  remaining:wholeNumber,
  threshold:wholeNumber
},{timestamps:true});
export default mongoose.model('Inventory',schema);
