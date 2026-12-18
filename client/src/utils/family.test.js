import test from 'node:test';
import assert from 'node:assert/strict';
import {matchMember,memberName,csvCell} from './family.js';
const profiles=[{_id:'dad',name:'Father',relationship:'Father'},{_id:'mom',name:'Mother',relationship:'Mother'},{_id:'child',name:'Child 1',relationship:'Child'}];
test('parents and children groups match only their family members',()=>{assert.equal(matchMember('dad','parents',profiles),true);assert.equal(matchMember('mom','parents',profiles),true);assert.equal(matchMember('child','parents',profiles),false);assert.equal(matchMember('child','kids',profiles),true);assert.equal(matchMember(null,'self',profiles),true);assert.equal(matchMember('dad','self',profiles),false);});
test('legacy records are labelled Myself; CSV cells escape spreadsheet formulas',()=>{assert.equal(memberName(null,profiles),'Myself');assert.equal(csvCell('=1+1'),"\"'=1+1\"");assert.equal(csvCell('a"b'),'"a""b"');});
