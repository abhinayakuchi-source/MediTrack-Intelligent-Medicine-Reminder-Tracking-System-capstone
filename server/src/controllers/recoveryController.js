import {randomBytes,createHash} from 'node:crypto';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import {isEmail,isPassword,httpError} from '../utils/validation.js';
import {sendEmail,emailConfigured,resetLink} from '../utils/email.js';

export const RESET_MESSAGE='If an account exists for that email, a reset link will be sent.';
export const hashResetToken=token=>createHash('sha256').update(token).digest('hex');
export function newResetToken(now=new Date()) {
  const token=randomBytes(32).toString('hex');
  return {token,hash:hashResetToken(token),expires:new Date(now.getTime()+15*60000)};
}
// Bounded in-process throttling. Request-source IP may be shared behind a proxy.
// Per-account cooldown is enforced atomically in MongoDB as well.
export function recoveryLimiter() {
  const counts=new Map();
  return (req,res,next)=>{
    const now=Date.now(), key=req.ip||req.socket.remoteAddress||'unknown';
    for(const [k,v] of counts)if(v.until<=now)counts.delete(k);
    if(!counts.has(key)&&counts.size>=5000)return next(httpError(429,'Please try again later.'));
    const entry=counts.get(key)||{count:0,until:now+15*60000};
    entry.count++;counts.set(key,entry);
    if(entry.count>20)return next(httpError(429,'Too many requests. Try again later.'));
    next();
  };
}
export async function forgot(req,res) {
  const email=typeof req.body?.email==='string'?req.body.email.trim().toLowerCase():'';
  if(!isEmail(email))throw httpError(400,'Enter a valid email address.');
  // Validate delivery settings (and trusted URL) independently of account existence.
  if(!emailConfigured()) return res.status(503).json({message:'Password recovery is temporarily unavailable.'});
  const now=new Date(), {token,hash,expires}=newResetToken(now);
  const link=resetLink(token);
  const user=await User.findOneAndUpdate({email,$or:[{resetRequestedAt:{$exists:false}},{resetRequestedAt:{$lte:new Date(now.getTime()-60000)}}]},{$set:{resetTokenHash:hash,resetExpires:expires,resetRequestedAt:now}},{new:true});
  res.status(202).json({message:RESET_MESSAGE});
  if(user) {
    // Async delivery after uniform response; never echo the raw token or provider secrets.
    try {await sendEmail(user.email,'MediTrack password reset','A password reset was requested. Open this link within 15 minutes: '+link+'\nIf you did not request this, ignore the email.');}
    catch {console.error('Password recovery email delivery failed. Check the email provider configuration.');}
  }
}
export async function reset(req,res) {
  const {token,password}=req.body??{};
  if(typeof token!=='string'||! /^[0-9a-f]{64}$/.test(token))throw httpError(400,'Reset link is invalid or expired.');
  if(!isPassword(password))throw httpError(400,'Password must be at least 8 characters and at most 72 UTF-8 bytes.');
  const hash=hashResetToken(token);
  const current=await User.findOne({resetTokenHash:hash,resetExpires:{$gt:new Date()}}).select('_id');
  if(!current)throw httpError(400,'Reset link is invalid or expired.');
  const passwordHash=await bcrypt.hash(password,12);
  // Compare and consume atomically. Concurrent uses cannot both reset.
  const updated=await User.findOneAndUpdate({_id:current._id,resetTokenHash:hash,resetExpires:{$gt:new Date()}},{$set:{password:passwordHash},$unset:{resetTokenHash:1,resetExpires:1},$inc:{authVersion:1}},{new:true,runValidators:true});
  if(!updated)throw httpError(400,'Reset link is invalid or expired.');
  res.json({message:'Password updated. Please sign in again.'});
}
