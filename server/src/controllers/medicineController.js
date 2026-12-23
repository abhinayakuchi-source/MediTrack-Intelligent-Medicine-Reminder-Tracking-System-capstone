import mongoose from 'mongoose';
import Medicine from '../models/Medicine.js';
import {validateFamilyId} from '../utils/family.js';
import {monthBounds,repeatDates} from '../utils/schedule.js';
import { httpError, isDateOnly, medicineInput } from '../utils/validation.js';

// Never accept user IDs, status, or update operators from the client.
function owned(req) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) throw httpError(400, 'Invalid medicine ID.');
  return { _id: req.params.id, user: req.userId };
}
function found(doc) {
  if (!doc) throw httpError(404, 'Medicine not found.');
  return doc;
}
function publicMedicine(doc) {
  return {
    _id: doc._id.toString(), medicineName: doc.medicineName, dosage: doc.dosage,
    date: doc.date.toISOString().slice(0, 10), time: doc.time, notes: doc.notes, status: doc.status, familyMemberId:doc.familyMemberId?String(doc.familyMemberId):null,emailReminder:Boolean(doc.emailReminder),
    ...(doc.seriesId ? {seriesId:String(doc.seriesId),seriesStart:doc.seriesStart,seriesEnd:doc.seriesEnd,
      seriesTotal:doc.seriesTotal,seriesFrequency:doc.seriesFrequency} : {})
  };
}
export async function list(req, res) {
  const filter = { user: req.userId };
  if (req.query.date !== undefined) {
    if (!isDateOnly(req.query.date)) throw httpError(400, 'Invalid date filter.');
    filter.date = new Date(req.query.date + 'T00:00:00.000Z');
  }
  if(req.query.month!==undefined) {
    if(req.query.date!==undefined)throw httpError(400,'Choose a date or a month, not both.');
    filter.date=monthBounds(req.query.month);
  }
  if(req.query.member!==undefined)filter.familyMemberId=await validateFamilyId(req.query.member,req.userId,{allowArchived:true});
  const docs = await Medicine.find(filter).sort({ date: 1, time: 1, _id: 1 });
  res.json(docs.map(publicMedicine));
}
async function input(req,existing) {
  const data=medicineInput(req.body);
  // Old clients may omit the new fields. Preserve them on edits.
  if(req.body.familyMemberId!==undefined)data.familyMemberId=await validateFamilyId(req.body.familyMemberId,req.userId,{allowArchived:!!existing && String(existing.familyMemberId)===req.body.familyMemberId});
  if(req.body.emailReminder!==undefined) {
    if(typeof req.body.emailReminder!=='boolean')throw httpError(400,'Invalid reminder setting.');
    data.emailReminder=req.body.emailReminder;
  }
  return data;
}
export async function create(req, res) {
  const doc = await Medicine.create({ ...await input(req), user: req.userId, status: 'Pending' });
  res.status(201).json(publicMedicine(doc));
}
export async function createSeries(req,res) {
  const data=await input(req);
  const dates=repeatDates(req.body.date,req.body.endDate,req.body.frequency);
  const seriesId=new mongoose.Types.ObjectId();
  const series={seriesId,seriesStart:req.body.date,seriesEnd:req.body.endDate,seriesTotal:dates.length,seriesFrequency:req.body.frequency};
  const docs=await Medicine.insertMany(dates.map(date=>({...data,date,...series,user:req.userId,status:'Pending'})));
  res.status(201).json({created:docs.length,first:publicMedicine(docs[0])});
}
export async function get(req, res) {
  res.json(publicMedicine(found(await Medicine.findOne(owned(req)))));
}
export async function update(req, res) {
  const existing=found(await Medicine.findOne(owned(req)));
  const changes=await input(req,existing);
  // A record reassigned to another person or renamed to a different sample medicine
  // is no longer part of the original series. Retained series entries keep the
  // original planned count; the report exposes missing entries rather than claiming completion.
  if(existing.seriesId && (
    changes.medicineName!==existing.medicineName || changes.dosage!==existing.dosage ||
    (changes.familyMemberId!==undefined && String(changes.familyMemberId||'')!==String(existing.familyMemberId||''))
  )) Object.assign(changes,{seriesId:null,seriesStart:null,seriesEnd:null,seriesTotal:null,seriesFrequency:null});
  const doc = await Medicine.findOneAndUpdate(owned(req), { $set: changes }, { new: true, runValidators: true });
  res.json(publicMedicine(found(doc)));
}
export async function markTaken(req, res) {
  const doc = await Medicine.findOneAndUpdate(owned(req), { $set: { status: 'Taken' } }, { new: true, runValidators: true });
  res.json(publicMedicine(found(doc)));
}
export async function remove(req, res) {
  found(await Medicine.findOneAndDelete(owned(req)));
  res.status(204).end();
}
