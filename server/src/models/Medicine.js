import mongoose from 'mongoose';
import { isTime, isDateOnly } from '../utils/validation.js';
const medicineSchema = new mongoose.Schema({
  medicineName: { type: String, required: true, trim: true, maxlength: 100 },
  dosage: { type: String, required: true, trim: true, maxlength: 80 },
  date: { type: Date, required: true, validate: date => date.getUTCHours() === 0 && date.getUTCMinutes() === 0 && date.getUTCSeconds() === 0 && date.getUTCMilliseconds() === 0 },
  time: { type: String, required: true, validate: isTime },
  notes: { type: String, trim: true, maxlength: 500, default: '' },
  familyMemberId: { type: mongoose.Schema.Types.ObjectId, ref: 'FamilyMember', default: null },
  emailReminder: { type: Boolean, default: false },
  // Recurrence identity and original planned span; absent for legacy and one-time entries.
  seriesId: { type: mongoose.Schema.Types.ObjectId, default: null },
  seriesStart: { type: String, validate: {validator: v => v == null || isDateOnly(v)}, default: null },
  seriesEnd: { type: String, validate: {validator: v => v == null || isDateOnly(v)}, default: null },
  seriesTotal: { type: Number, min: 1, max: 90, validate: {validator: v => v == null || Number.isInteger(v)}, default: null },
  seriesFrequency: { type: String, enum: ['daily','weekly',null], default: null },
  status: { type: String, enum: ['Pending', 'Taken'], default: 'Pending' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, immutable: true }
}, { timestamps: true });
// User-first index supports filtering and chronological results.
medicineSchema.index({ user: 1, date: 1, time: 1 });
medicineSchema.index({user:1,familyMemberId:1,date:1});
export default mongoose.model('Medicine', medicineSchema);
