import {Router} from 'express';
import mongoose from 'mongoose';
import Notification from '../models/Notification.js';
import Medicine from '../models/Medicine.js';
import FamilyMember from '../models/FamilyMember.js';
import {requireAuth} from '../middleware/auth.js';
import {scanReminders} from '../utils/notifications.js';
import {httpError} from '../utils/validation.js';
const router=Router();
router.use(requireAuth);
router.post('/refresh',async(req,res)=>res.json(await scanReminders({user:req.userId})));
router.get('/',async(req,res)=>{
  const notes=await Notification.find({user:req.userId}).sort({createdAt:-1}).limit(100);
  const [meds,members]=await Promise.all([Medicine.find({user:req.userId,_id:{$in:notes.map(n=>n.medicine)}}),FamilyMember.find({user:req.userId})]);
  const byId=new Map(meds.map(m=>[String(m._id),m])),people=new Map(members.map(m=>[String(m._id),m.name]));
  res.json(notes.map(n=>{
    const med=byId.get(String(n.medicine));
    const sameSchedule=med && med.date.toISOString().slice(0,10)+'T'+med.time===n.scheduleKey;
    return {_id:String(n._id),event:n.event,read:n.read,emailStatus:n.emailStatus,
      medicineName:sameSchedule?med.medicineName:'Previous schedule',
      ...(sameSchedule ? {familyMemberId:med.familyMemberId?String(med.familyMemberId):null} : {}),
      familyName:sameSchedule?(med.familyMemberId?people.get(String(med.familyMemberId))||'Family member':'Myself'):'',
      date:n.scheduleKey.slice(0,10),time:n.scheduleKey.slice(11),createdAt:n.createdAt};
  }));
});
router.patch('/:id/read',async(req,res)=>{
  if(!mongoose.isObjectIdOrHexString(req.params.id))throw httpError(400,'Invalid notification ID.');
  const note=await Notification.findOneAndUpdate({_id:req.params.id,user:req.userId},{$set:{read:true}},{new:true});
  if(!note)throw httpError(404,'Notification not found.');
  res.json({read:true});
});
export default router;
