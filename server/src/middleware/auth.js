import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { httpError } from '../utils/validation.js';
export async function requireAuth(req,res,next) {
  const match=/^Bearer (\S+)$/.exec(req.get('Authorization')||'');
  if(!match)return next(httpError(401,'Sign in to continue.'));
  let payload;
  try {
    payload=jwt.verify(match[1],process.env.JWT_SECRET,{algorithms:['HS256']});
    if(!mongoose.isObjectIdOrHexString(payload.sub))throw new Error();
  }catch{return next(httpError(401,'Session expired or invalid. Please sign in again.'));}
  try {
    const user=await User.findOne({_id:payload.sub}).select('authVersion');
    if(!user||(payload.ver??0)!==(user.authVersion??0))return next(httpError(401,'Session expired or invalid. Please sign in again.'));
    req.userId=payload.sub;
    next();
  }catch(err){next(err);}
}
