import {Router} from 'express';
import mongoose from 'mongoose';
import FamilyMember from '../models/FamilyMember.js';
import {requireAuth} from '../middleware/auth.js';
import {httpError} from '../utils/validation.js';
import {profileInput} from '../utils/family.js';
const router=Router();
router.use(requireAuth);
const publicProfile=m=>({_id:String(m._id),name:m.name,relationship:m.relationship,archived:m.archived});
function owned(req){if(!mongoose.isObjectIdOrHexString(req.params.id))throw httpError(400,'Invalid profile ID.');return {_id:req.params.id,user:req.userId};}
router.get('/',async(req,res)=>res.json((await FamilyMember.find({user:req.userId}).sort({createdAt:1})).map(publicProfile)));
router.post('/',async(req,res)=>{
  if(req.body?.permissionConfirmed!==true)throw httpError(400,'Confirm authority to manage this fictional profile.');
  const profile=await FamilyMember.create({...profileInput(req.body),user:req.userId});res.status(201).json(publicProfile(profile));
});
router.put('/:id',async(req,res)=>{
  const profile=await FamilyMember.findOneAndUpdate(owned(req),{$set:profileInput(req.body)},{new:true,runValidators:true});
  if(!profile)throw httpError(404,'Family member unavailable.');res.json(publicProfile(profile));
});
// Archive, not cascade-delete. Existing medicine history stays available.
router.patch('/:id/archive',async(req,res)=>{
  if(typeof req.body?.archived!=='boolean')throw httpError(400,'Choose archive or restore.');
  const profile=await FamilyMember.findOneAndUpdate(owned(req),{$set:{archived:req.body.archived}},{new:true});
  if(!profile)throw httpError(404,'Family member unavailable.');res.json(publicProfile(profile));
});
export default router;
