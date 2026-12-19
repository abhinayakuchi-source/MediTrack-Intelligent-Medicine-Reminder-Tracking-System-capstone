import mongoose from 'mongoose';
import FamilyMember from '../models/FamilyMember.js';
import {httpError} from './validation.js';
export const RELATIONSHIPS=['Father','Mother','Child','Other'];
export async function validateFamilyId(value,user,{allowArchived=false}={}) {
  if(value===null||value===undefined||value===''||value==='self')return null;
  if(typeof value!=='string'||!mongoose.isObjectIdOrHexString(value))throw httpError(400,'Invalid family member ID.');
  const profile=await FamilyMember.findOne({_id:value,user});
  if(!profile||(!allowArchived&&profile.archived))throw httpError(404,'Family member unavailable.');
  return profile._id;
}
export function profileInput(body) {
  const name=typeof body?.name==='string'?body.name.trim():'';
  if(!name||name.length>80||!RELATIONSHIPS.includes(body?.relationship))throw httpError(400,'Enter a fictional profile name and valid relationship.');
  return {name,relationship:body.relationship};
}
