import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseCSV,features,candidates,grade,outcome,makeDemo,caseIndices,reference} from '../dist/engine.mjs';
import {patterns} from '../dist/curriculum.mjs';
const header='timestamp,open,high,low,close,volume\n';
test('imports quoted CSV, sorts nothing silently and respects offset',()=>{
 const b=parseCSV('\uFEFF'+header+'"2025-01-02T09:30:00-05:00",100,102,99,101,20\n2025-01-02T09:31:00-05:00,101,103,100,102,0');
 assert.equal(b.length,2);assert.equal(new Date(b[0].timestamp).toISOString(),'2025-01-02T14:30:00.000Z');
});
test('rejects bad candles, missing values, duplicate/out-of-order times and non-minute rows',()=>{
 for(const rows of ['2025-01-01T00:00:00Z,1,0,2,1,5','2025-01-01T00:00:00Z,1,2,0.5,1,','2025-01-01T00:00:00Z,1,2,0.5,1,-1','2025-01-01T00:00:01Z,1,2,0.5,1,5','2025-01-01T00:00:00,1,2,0.5,1,5']) assert.throws(()=>parseCSV(header+rows));
 const row='2025-01-01T00:00:00Z,1,2,0.5,1,5';assert.throws(()=>parseCSV(header+row+'\n'+row));
 assert.throws(()=>parseCSV(header+row+'\n2024-01-01T00:00:00Z,1,2,0.5,1,5'));
 assert.throws(()=>parseCSV(header+'2025-01-01T00:00:00Z,1,2,0.5,1,1.5'));
});
test('allows gaps without fabricating volume; rejects subminute cadence',()=>{
 assert.equal(parseCSV(header+'2025-01-01T00:00:00Z,1,2,0.5,1,5\n2025-01-01T00:04:00Z,1,2,0.5,1,5').length,2);
 assert.throws(()=>parseCSV(header+'2025-01-01T00:00:00Z,1,2,0.5,1,5\n2025-01-01T00:00:30Z,1,2,0.5,1,5'));
});
test('features and candidates cannot see changed future; up bar uses previous close',()=>{
 const b=makeDemo();const i=70;const altered=b.map((x,n)=>n>i?{...x,close:999999,volume:999999}:x);
 assert.deepEqual(features(b,i),features(altered,i));assert.deepEqual(candidates(b,i),candidates(altered,i));
 const x=b.slice(0,31);x[30]={...x[30],open:22000,high:23000,low:19000,close:x[29].close+1};assert.equal(features(x,30).direction,'up');
});
test('grade is causal, accepts neutral/ambiguous and outcome is separately evaluated',()=>{
 const b=makeDemo();const i=70;const f=features(b,i);const answer={pattern:candidates(b,i)[0]||'none',bias:'neutral',...f.rubric};
 const g=grade(b,i,answer);assert.equal(g.skills.background,1);assert.equal(g.skills.confirmation,1);
 assert.deepEqual(g,grade(b.slice(0,i+1),i,answer));assert.equal(outcome(b,i,i).status,'pending');
 assert.ok(['up','down','flat'].includes(outcome(b,i,i+5).direction));
});
test('demo is deterministic, valid and cases include unfiltered/no-setup bars',()=>{
 const b=makeDemo();assert.deepEqual(b,makeDemo());assert.equal(b.length,480);
 assert.ok(b.every(x=>x.low<=Math.min(x.open,x.close)&&x.high>=Math.max(x.open,x.close)&&x.volume>=0));
 assert.ok(caseIndices(b).length>50);assert.ok(caseIndices(b).some(i=>!candidates(b,i).length));
});
test('rejects calendar rollover; gaps reset context and exclude crossing outcomes',()=>{
 assert.throws(()=>parseCSV(header+'2025-02-30T00:00:00Z,100,102,99,101,20'));
 const b=makeDemo();for(let i=100;i<b.length;i++)b[i].timestamp+=60000;
 assert.ok(!caseIndices(b).some(i=>i>=95&&i<130));
});
test('overlapping candidates accept ambiguity and never retroactively relabel a test',()=>{
 const b=Array.from({length:25},(_,i)=>({timestamp:i*60000,open:100,high:102,low:98,close:100,volume:1000}));
 b[21]={...b[21],low:97,high:101,open:100,close:100.5,volume:100};
 assert.ok(candidates(b,21).includes('test'));
 b[22]={...b[22],open:100.5,high:101,low:95,close:96,volume:1000};
 assert.ok(candidates(b,22).includes('failed-test'));assert.ok(!candidates(b,21).includes('failed-test'));
 b[22]={...b[22],low:97,high:103,close:102};assert.ok(candidates(b,22).includes('successful-test'));
 const x=makeDemo();const i=caseIndices(x).find(i=>candidates(x,i).length>1);assert.notEqual(i,undefined);
 assert.equal(grade(x,i,{pattern:'ambiguous'}).skills.pattern,1);
});
test('each of the 18 teaching candidates is reachable using causal fixtures',()=>{
 const base=(trend=0)=>Array.from({length:30},(_,i)=>({timestamp:i*60000,open:100+trend*(i-20),high:102+trend*(i-20),low:98+trend*(i-20),close:100+trend*(i-20),volume:1000}));
 const bar=(open,high,low,close,volume=2000)=>({open,high,low,close,volume});
 const definitions={
  stopping:[-1,bar(101,104,95,100)],'selling-climax':[-1,bar(101,103,90,99,3000)],
  'buying-climax':[1,bar(99,110,97,100,3000)],'no-demand':[0,bar(100,101,99,100.5,100)],
  'no-supply':[0,bar(100,101,99,99.5,100)],test:[0,bar(100,101,97,100.5,100)],
  upthrust:[0,bar(100,108,98,99)],shakeout:[0,bar(100,105,90,104)],
  absorption:[0,bar(100,101,99,100.5)],'effort-rise':[0,bar(100,109,99,108)],
  'effort-fall':[0,bar(100,101,91,92)],'end-rising':[1,bar(100,102,100,101,2000)],
  'test-rising':[1,bar(99,101,96,100,100)]
 };
 for(const [id,[trend,b]] of Object.entries(definitions)){const data=base(trend);Object.assign(data[20],b);assert.ok(candidates(data,20).includes(id),id);}
 for(const id of ['bottom-reversal','two-bar']){const data=base(-1);Object.assign(data[19],bar(110,111,98,99));Object.assign(data[20],bar(99,114,97,113));assert.ok(candidates(data,20).includes(id),id);}
 {const data=base(1);Object.assign(data[19],bar(90,102,89,101));Object.assign(data[20],bar(101,103,86,87));assert.ok(candidates(data,20).includes('top-reversal'));}
 for(const [id,close] of [['successful-test',103],['failed-test',96]]){const data=base();Object.assign(data[20],bar(100,101,97,100.5,100));Object.assign(data[21],bar(100,104,95,close));assert.ok(candidates(data,21).includes(id),id);}
 assert.equal(patterns.length,18);
});
test('low-volume bar signature alone is not a directional market reading',()=>{
 const bars=Array.from({length:25},(_,i)=>({timestamp:i*60000,open:100,high:102,low:98,close:100,volume:1000}));
 bars[20]={...bars[20],open:100,high:101,low:99,close:100.5,volume:100};
 assert.ok(candidates(bars,20).includes('no-demand'));assert.equal(reference(bars,20).bias,'neutral');
});

