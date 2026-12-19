import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Medicine from './models/Medicine.js';
import Notification from './models/Notification.js';
import FamilyMember from './models/FamilyMember.js';
import Inventory from './models/Inventory.js';

try {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be at least 32 characters.');
  await connectDB(process.env.MONGO_URI);
  await Promise.all([User.init(), Medicine.init(),Notification.init(),FamilyMember.init(),Inventory.init()]);
  const port = Number(process.env.PORT || 5000);
  const server = createApp().listen(port, '0.0.0.0', () => console.log('Server listening on port ' + port));
  for (const signal of ['SIGINT','SIGTERM']) process.on(signal, () => {
    server.close(async () => { await mongoose.disconnect(); process.exit(0); });
  });
} catch (err) {
  console.error('MongoDB diagnostic:', err.name, err.code, err.codeName);
  console.error('Startup failed. Verify MongoDB URI, access, and JWT_SECRET.', err.name === 'Error' && /JWT_SECRET|MONGO_URI/.test(err.message) ? err.message : err.name);
  await mongoose.disconnect();
  process.exitCode = 1;
}
