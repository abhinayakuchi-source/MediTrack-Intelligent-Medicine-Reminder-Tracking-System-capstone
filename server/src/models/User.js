import mongoose from 'mongoose';
import { isEmail } from '../utils/validation.js';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, validate: isEmail },
  // Stored as a bcrypt hash, never as plaintext. Hidden in normal queries.
  password: { type: String, required: true, select: false, minlength: 60, maxlength: 60 },
  authVersion: { type: Number, default: 0, min: 0 },
  resetTokenHash: { type: String, select: false },
  resetExpires: { type: Date, select: false },
  resetRequestedAt: { type: Date, select: false }
}, { timestamps: true });
export default mongoose.model('User', userSchema);
