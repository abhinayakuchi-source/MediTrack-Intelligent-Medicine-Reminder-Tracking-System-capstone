import 'dotenv/config';
import mongoose from 'mongoose';
import {connectDB} from '../config/db.js';
import Notification from '../models/Notification.js';
import {scanReminders} from '../utils/notifications.js';
import {emailConfigured} from '../utils/email.js';
try {
  if(!emailConfigured())console.warn('Email not configured; recording in-app events only.');
  await connectDB(process.env.MONGO_URI);
  await Notification.init();
  const result=await scanReminders({deliverEmail:true});
  console.log('Reminder job:',result);
  if(result.failures)process.exitCode=1;
}catch(err){console.error('Reminder job failed:',err.name);process.exitCode=1;}
finally{await mongoose.disconnect();}
