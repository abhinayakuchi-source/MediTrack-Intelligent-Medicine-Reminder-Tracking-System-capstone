import Medicine from '../models/Medicine.js';
import FamilyMember from '../models/FamilyMember.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import {reminderEvent} from './schedule.js';
import {sendEmail,emailConfigured} from './email.js';
const title={due:'Scheduled reminder is due',unconfirmed:'Schedule not marked complete'};
// A deliberate 24-hour catch-up window, not a medical alert or guarantee.
export async function scanReminders({user,deliverEmail=false,now=new Date()}={}) {
  const localDay=new Date(now.getTime()+330*60000).toISOString().slice(0,10);
  const end=new Date(localDay+'T00:00:00Z'),start=new Date(end.getTime()-86400000);
  const filter={status:'Pending',date:{$gte:start,$lte:end},...(user?{user}:{})};
  let events=0,emails=0,failures=0;
  for await(const m of Medicine.find(filter).cursor()) {
    const event=reminderEvent(m,now);if(!event)continue;
    if(m.familyMemberId) {
      const family=await FamilyMember.findOne({_id:m.familyMemberId,user:m.user});
      if(!family||family.archived)continue;
    }
    const scheduleKey=m.date.toISOString().slice(0,10)+'T'+m.time;
    const identity={user:m.user,medicine:m._id,scheduleKey,event};
    let note;
    try {
      note=await Notification.findOneAndUpdate(identity,{$setOnInsert:{...identity,emailStatus:m.emailReminder?'pending':'off'}},{upsert:true,new:true,setDefaultsOnInsert:true});
    }catch(err){if(err.code!==11000)throw err;note=await Notification.findOne(identity);}
    if(!note)continue;
    events++;
    if(!deliverEmail||!m.emailReminder||!emailConfigured())continue;
    // Atomic claim gives at most one send attempt, even if schedulers overlap.
    const claimed=await Notification.findOneAndUpdate({_id:note._id,emailStatus:'pending'},{$set:{emailStatus:'attempting'}},{new:true});
    if(!claimed)continue;
    try {
      const owner=await User.findOne({_id:m.user}).select('email');
      if(!owner)throw new Error('Account missing');
      // Generic email avoids revealing names, medical details or family information.
      await sendEmail(owner.email,'MediTrack schedule reminder',title[event]+'. Sign in to your MediTrack workspace to review fictional schedule entries. This is an educational demo, not medical advice.');
      await Notification.updateOne({_id:note._id},{$set:{emailStatus:'sent'}});emails++;
    }catch {
      await Notification.updateOne({_id:note._id},{$set:{emailStatus:'failed'}});failures++;
    }
  }
  return {events,emails,failures};
}
