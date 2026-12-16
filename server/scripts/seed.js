import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import User from '../src/models/User.js';
import Medicine from '../src/models/Medicine.js';
import { connectDB } from '../src/config/db.js';
const dateKey = d => [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
const timeKey = d => [d.getHours(), d.getMinutes()].map(n => String(n).padStart(2,'0')).join(':');
const now = new Date();
try {
  await connectDB(process.env.MONGO_URI);
  await Promise.all([User.init(), Medicine.init()]);
  const email = 'demo@meditrack.example';
  const password = 'DemoOnly!2026';
  // Intentionally reset only the clearly designated sample account.
  const user = await User.findOneAndUpdate({ email }, { $set: { name: 'Demo Student', password: await bcrypt.hash(password, 12) }, $setOnInsert: { email } }, { upsert: true, new: true, runValidators: true });
  await Medicine.deleteMany({ user: user._id });
  const examples = [
    ['Sample A','1 demo unit',-40,'Pending','Fictional schedule'],
    ['Sample B','1 demo unit',-2,'Pending','Practice reminder'],
    ['Sample C','1 demo unit',40,'Pending','Practice upcoming entry'],
    ['Sample D','1 demo unit',-65,'Taken','Practice completed entry'],
    ['Sample E','1 demo unit',1440,'Pending','Tomorrow schedule']
  ];
  await Medicine.insertMany(examples.map(([medicineName,dosage,offset,status,notes]) => {
    const moment = new Date(now.getTime()+offset*60000);
    return { medicineName, dosage, date: new Date(dateKey(moment)+'T00:00:00.000Z'), time: timeKey(moment), notes, status, user: user._id };
  }));
  console.log('Sample-only account:', email, '/', password);
  console.log('Seed follows this computer’s local clock. Close to midnight some examples appear on adjacent dates.');
} catch (err) {
  console.error('Demo seed failed:',err.name); process.exitCode=1;
} finally { await mongoose.disconnect(); }
