import {patterns} from './curriculum.mjs';
export function parseCSV(text){
 const rows=[];let row=[],field='',quoted=false;
 for(let n=0;n<text.length;n++){
  const c=text[n];if(c==='"'){if(quoted&&text[n+1]==='"'){field+='"';n++;}else quoted=!quoted;}
  else if(c===','&&!quoted){row.push(field.trim());field='';}
  else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[n+1]==='\n')n++;row.push(field.trim());if(row.some(Boolean))rows.push(row);row=[];field='';}
  else field+=c;
 }
 if(quoted)throw Error('CSV มีเครื่องหมายคำพูดที่ปิดไม่ครบ');
 row.push(field.trim());if(row.some(Boolean))rows.push(row);
 if(rows.length<2)throw Error('ไม่พบแถวข้อมูล');
 const head=rows.shift().map(x=>x.replace(/^\uFEFF/,'').toLowerCase());
 const required=['timestamp','open','high','low','close','volume'];
 if(new Set(head).size!==head.length||required.some(k=>!head.includes(k)))throw Error('ต้องมี timestamp,open,high,low,close,volume โดยไม่ซ้ำ');
 let prev=-Infinity;
 return rows.map((r,n)=>{
  const fail=m=>{throw Error(`แถว ${n+2}: ${m}`);};
  if(r.length!==head.length)fail('จำนวนคอลัมน์ไม่ตรง header');
  const raw=Object.fromEntries(head.map((k,j)=>[k,r[j]]));
  if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d:00(?:\.0+)?(?:Z|[+-]\d\d:\d\d)$/i.test(raw.timestamp))fail('timestamp ต้องเป็น ISO 8601 พร้อม timezone และวินาที 00 เช่น 2025-01-02T09:30:00-05:00');
  const datePart=raw.timestamp.slice(0,10),calendar=new Date(datePart+'T00:00:00Z');
  if(!Number.isFinite(calendar.getTime())||calendar.toISOString().slice(0,10)!==datePart)fail('วันที่ปฏิทินไม่ถูกต้อง');
  const timestamp=Date.parse(raw.timestamp);if(!Number.isFinite(timestamp)||timestamp<=prev)fail('เวลาไม่ถูกต้อง ซ้ำ หรือไม่เรียงจากเก่าไปใหม่');prev=timestamp;
  const b={timestamp};for(const k of required.slice(1)){if(raw[k]===''||!/^\d+(?:\.\d+)?$/.test(raw[k]))fail(`${k} ต้องเป็นตัวเลขไม่ติดลบ`);b[k]=Number(raw[k]);if(!Number.isFinite(b[k]))fail(`${k} ไม่ถูกต้อง`);}
  if(!Number.isSafeInteger(b.volume))fail('volume ต้องเป็นจำนวนสัญญาซื้อขายเต็มจำนวน');
  if(b.low>Math.min(b.open,b.close)||b.high<Math.max(b.open,b.close)||b.low>b.high||b.low<=0)fail('OHLC ไม่สอดคล้องกัน หรือราคาไม่เป็นบวก');
  return b;
 });
}
const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
export function features(bars,i){
 if(i<20||i>=bars.length)throw Error('ต้องมี background อย่างน้อย 20 แท่ง');
 const b=bars[i],p=bars[i-1],history=bars.slice(i-20,i),recent=bars.slice(i-10,i);
 const meanSpread=avg(history.map(x=>x.high-x.low))||0.25;
 const meanVolume=avg(history.map(x=>x.volume));
 const spread=b.high-b.low,vr=meanVolume?b.volume/meanVolume:0,sr=spread/meanSpread,cp=spread?(b.close-b.low)/spread:0.5;
 const drift=(p.close-bars[i-10].close)/meanSpread;
 const background=drift>1.5?'up':drift< -1.5?'down':'range';
 const direction=b.close>p.close?'up':b.close<p.close?'down':'level';
 const lowVolume=b.volume<p.volume&&b.volume<bars[i-2].volume;
 const priorLow=Math.min(...recent.map(x=>x.low)),priorHigh=Math.max(...recent.map(x=>x.high));
 const confirmation='pending';
 return {spread,vr,sr,cp,background,direction,lowVolume,priorLow,priorHigh,meanSpread,
  rubric:{background,effort:vr<0.75?'low':vr>=1.6?'high':'normal',result:sr<=0.8?'narrow':sr>=1.35?'wide':'normal',close:cp<=0.3?'low':cp>=0.7?'high':'middle',confirmation}};
}
function isTest(bars,i){if(i<20)return false;const f=features(bars,i);return bars[i].low<bars[i-1].low&&f.vr<0.75&&f.cp>=0.65;}
export function candidates(bars,i){
 const f=features(bars,i),b=bars[i],p=bars[i-1];const ids=[];const add=(id,ok)=>{if(ok)ids.push(id);};
 const up=f.direction==='up',down=f.direction==='down',high=f.vr>=1.6,wide=f.sr>=1.35,narrow=f.sr<=0.8;
 add('stopping',down&&high&&f.cp>=0.45&&f.background==='down');
 add('selling-climax',down&&f.vr>=2.2&&wide&&f.cp>=0.4&&b.low<f.priorLow&&f.background==='down');
 add('buying-climax',up&&f.vr>=2.2&&wide&&f.cp<=0.6&&b.high>f.priorHigh&&f.background==='up');
 add('no-demand',up&&narrow&&f.lowVolume);add('no-supply',down&&narrow&&f.lowVolume);
 add('test',isTest(bars,i));add('successful-test',isTest(bars,i-1)&&b.close>p.high);add('failed-test',isTest(bars,i-1)&&b.close<p.low);
 add('upthrust',b.high>f.priorHigh&&f.cp<=0.3);add('shakeout',b.low<f.priorLow&&wide&&high&&f.cp>=0.7);
 const prevWide=p.high-p.low>=f.meanSpread*1.35;
 const reverseUp=prevWide&&p.close<bars[i-2].close&&up&&wide&&b.close>p.high;
 const reverseDown=prevWide&&p.close>bars[i-2].close&&down&&wide&&b.close<p.low;
 add('bottom-reversal',reverseUp&&f.background==='down');add('top-reversal',reverseDown&&f.background==='up');add('two-bar',reverseUp||reverseDown);
 add('absorption',high&&narrow);add('effort-rise',up&&wide&&high&&f.cp>=0.75);add('effort-fall',down&&wide&&high&&f.cp<=0.25);
 add('end-rising',f.background==='up'&&b.high>f.priorHigh&&high&&narrow&&f.cp<=0.6);add('test-rising',isTest(bars,i)&&f.background==='up');return ids;
}
export function reference(bars,i){
 const f=features(bars,i),ids=candidates(bars,i);
 const biases=new Set(ids.map(id=>{
  if(id==='no-demand'&&f.background!=='down')return 'neutral';
  if(id==='no-supply'&&f.background!=='up')return 'neutral';
  if(id==='test'&&f.background!=='up')return 'neutral';
  return patterns.find(p=>p.id===id).bias;
 }).filter(b=>b!=='neutral'));
 const bias=biases.size===1?[...biases][0]:'neutral';
 const rubric={...f.rubric,confirmation:ids.includes('failed-test')?'invalidated':ids.includes('successful-test')?'confirmed':'pending'};
 return {ids,bias,rubric};
}
export function grade(bars,i,answer){
 const r=reference(bars,i);const accepted=r.ids.length?r.ids:['none'];if(r.ids.length>1)accepted.push('ambiguous');
 const skills={pattern:Number(accepted.includes(answer.pattern)),bias:Number(answer.bias===r.bias)};
 for(const key of Object.keys(r.rubric))skills[key]=Number(answer[key]===r.rubric[key]);
 return {skills,reference:r,accepted,total:Object.values(skills).reduce((a,b)=>a+b,0),max:7};
}
export function outcome(bars,i,revealed){
 const end=Math.min(i+5,revealed,bars.length-1);if(end<=i)return {status:'pending'};
 const delta=bars[end].close-bars[i].close,scale=features(bars,i).meanSpread;
 const direction=Math.abs(delta)<=scale*0.25?'flat':delta>0?'up':'down';
 const bias=reference(bars,i).bias;
 const later=bars.slice(i+1,end+1);
 const invalidated=bias==='strength'?later.some(b=>b.close<bars[i].low):bias==='weakness'?later.some(b=>b.close>bars[i].high):false;
 return {status:end<i+5?'partial':'complete',direction,delta,bars:end-i,invalidated,bias};
}
export function caseIndices(bars){
 // Do not select using future outcomes. Gaps > 1 minute reset the exercise context.
 const indices=[];let contiguous=0;
 for(let i=1;i<bars.length;i++){
  contiguous=bars[i].timestamp-bars[i-1].timestamp===60000?contiguous+1:0;
  if(contiguous>=30&&i+5<bars.length&&bars[i+5].timestamp-bars[i].timestamp===5*60000)indices.push(i);
 }
 return indices;
}
export function makeDemo(){
 let seed=43177,price=21000;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};const bars=[];
 for(let i=0;i<480;i++){
  const open=price;const change=(random()-.5)*12+Math.sin(i/29)*1.7;
  const close=Math.round((open+change)*4)/4;
  const high=Math.ceil((Math.max(open,close)+random()*5)*4)/4,low=Math.floor((Math.min(open,close)-random()*5)*4)/4;
  let volume=Math.floor(100+random()*900);if(i%37===0)volume*=4;
  bars.push({timestamp:Date.UTC(2025,0,2,14,30)+i*60000,open,high,low,close,volume});price=close;
 }return bars;
}
