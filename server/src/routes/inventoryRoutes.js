import {Router} from 'express';
import mongoose from 'mongoose';
import Inventory from '../models/Inventory.js';
import {requireAuth} from '../middleware/auth.js';
import {httpError} from '../utils/validation.js';
import {validateFamilyId} from '../utils/family.js';
const router=Router();router.use(requireAuth);
function owned(req){if(!mongoose.isObjectIdOrHexString(req.params.id))throw httpError(400,'Invalid inventory ID.');return {_id:req.params.id,user:req.userId};}
async function input(req){
  const {name,remaining,threshold,familyMemberId}=req.body??{};
  if(typeof name!=='string'||!name.trim()||name.trim().length>100||![remaining,threshold].every(n=>Number.isInteger(n)&&n>=0&&n<=100000))throw httpError(400,'Enter a sample name and whole-number stock and threshold.');
  return {name:name.trim(),remaining,threshold,familyMemberId:await validateFamilyId(familyMemberId,req.userId,{allowArchived:true})};
}
const serialize=m=>({_id:String(m._id),name:m.name,remaining:m.remaining,threshold:m.threshold,familyMemberId:m.familyMemberId?String(m.familyMemberId):null,low:m.remaining<=m.threshold});
router.get('/',async(req,res)=>res.json((await Inventory.find({user:req.userId}).sort({name:1})).map(serialize)));
router.post('/',async(req,res)=>res.status(201).json(serialize(await Inventory.create({...await input(req),user:req.userId}))));
router.put('/:id',async(req,res)=>{const item=await Inventory.findOneAndUpdate(owned(req),{$set:await input(req)},{new:true,runValidators:true});if(!item)throw httpError(404,'Item not found.');res.json(serialize(item));});
router.delete('/:id',async(req,res)=>{if(!await Inventory.findOneAndDelete(owned(req)))throw httpError(404,'Item not found.');res.status(204).end();});
export default router;
