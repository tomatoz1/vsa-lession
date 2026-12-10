import {patterns} from './curriculum.mjs';
// Hand-drawn teaching OHLCV, deliberately independent of the market-data engine.
const down=[[121,122,116,117,90],[117,119,112,113,100],[113,114,108,109,105],[109,111,104,105,120],[105,106,100,101,125],[101,104,98,99,140]];
const up=[[89,94,88,93,70],[93,97,92,96,85],[96,101,95,100,90],[100,104,99,103,100],[103,108,102,107,105],[107,110,106,109,110]];
const range=[[100,104,98,102,100],[102,103,97,99,95],[99,103,98,101,105],[101,104,99,102,90],[102,103,97,99,100],[99,102,98,100,95]];
const drawing=(context,tail,signal,note,extra={})=>({bars:[...context,...tail],signal:context.length+signal,note,...extra});
export const illustrations={
 stopping:drawing(down,[[99,101,92,98,330]],0,'ขาลง → Volume พุ่ง แต่ Close ฟื้นห่าง Low: สงสัยว่ามีแรงรับ ต้องรอทดสอบและยืนยัน'),
 'selling-climax':drawing(down,[[99,101,85,95,470]],0,'ปลายขาลง: Spread และ Volume สูงผิดปกติ ปิดพ้น Low ยังไม่เรียกจุดต่ำสุดจนเห็นการตอบสนอง'),
 'buying-climax':drawing(up,[[109,124,108,114,470]],0,'ปลายขาขึ้น: เร่งขึ้นด้วย Volume สูงมาก แต่ปิดห่าง High อาจมี Supply แทรก'),
 'no-demand':drawing(down,[[99,101,98.5,100,30]],0,'ในบริบทอ่อนแอ: Close สูงกว่าแท่งก่อน แต่ Spread แคบและ Volume ต่ำกว่าสองแท่งก่อน'),
 'no-supply':drawing(up,[[109,109.5,107.5,108,25]],0,'ในบริบทแข็งแรง: Close ต่ำกว่าแท่งก่อนเล็กน้อย Spread แคบและ Volume ลด รอการตอบสนองขึ้น'),
 test:drawing(range,[[100,101,94,100,25]],0,'ลงทดสอบ Low แล้วปิดส่วนบนด้วย Volume เบา: ยังเป็น Test candidate ไม่ใช่ Successful Test'),
 'successful-test':drawing(up,[[109,110,104,109,30],[109,115,108,114,135]],1,'Test มาก่อน แล้วแท่งถัดไปปิดเหนือ High ของ Test จึงเห็นการตอบสนองแล้ว ไม่ติดป้ายสำเร็จย้อนหลัง',{test:6}),
 'failed-test':drawing(up,[[109,110,104,109,30],[109,110,100,102,170]],1,'Test มาก่อน แต่แท่งถัดไปปิดต่ำกว่า Low ของ Test: หลักฐานใหม่ล้มล้างสมมติฐานเดิม',{test:6}),
 upthrust:drawing(up,[[109,118,106,107,250]],0,'High ทะลุยอดก่อน แล้ว Close กลับลงส่วนล่าง: ราคาด้านบนถูกปฏิเสธ ยังต้องดู Background'),
 shakeout:drawing(range,[[100,103,88,102,320]],0,'หลุดฐานเดิมแล้วฟื้นปิดส่วนบน พร้อม Volume สูง: อาจเป็น Shakeout แต่ต้องรอยืนยัน'),
 'bottom-reversal':drawing(down,[[99,100,91,92,250],[92,104,91,103,260]],1,'ใกล้ฐานหลังขาลง: แท่งลงกว้าง ตามด้วยแท่งขึ้นกว้างปิดเหนือ High แท่งแรก',{pair:6}),
 'top-reversal':drawing(up,[[109,118,108,117,250],[117,118,105,106,280]],1,'ใกล้ยอดหลังขาขึ้น: แท่งขึ้นกว้าง ตามด้วยแท่งลงกว้างปิดต่ำกว่า Low แท่งแรก',{pair:6}),
 'two-bar':drawing(range,[[100,101,91,92,200],[92,103,91,102,230]],1,'โครงสร้างกลับทิศสองแท่ง: แท่งสองกลับผ่านอีกด้านของแท่งแรก ชื่อรูปแบบเพียงอย่างเดียวไม่ระบุบริบท',{pair:6}),
 absorption:drawing(up,[[109,111,108,109.5,380]],0,'Effort สูง แต่ Spread และความคืบหน้าจำกัด: ยังระบุไม่ได้ว่าฝ่ายใดกำลังดูดซับจาก OHLCV อย่างเดียว'),
 'effort-rise':drawing(range,[[100,111,99,110,280]],0,'Volume เพิ่มพร้อม Spread ขึ้นกว้างและ Close ใกล้ High: Effort สร้าง Result ขาขึ้น'),
 'effort-fall':drawing(range,[[100,101,89,90,280]],0,'Volume เพิ่มพร้อม Spread ลงกว้างและ Close ใกล้ Low: Effort สร้าง Result ขาลง'),
 'end-rising':drawing(up,[[110,112,109,110,420]],0,'หลังขึ้นต่อเนื่อง: ขึ้นสู่ High ใหม่ แต่ Spread แคบ Volume สูงมาก และ Close ไม่แข็งแรง'),
 'test-rising':drawing(up,[[109,110,105,109,25]],0,'Test ที่อยู่ในบริบทขาขึ้น: ลงสำรวจแรงขายด้วย Volume ลดและปิดกลับสูง ต้องรอแท่งขึ้นยืนยัน')
};
export function patternIllustration(id){
 const d=illustrations[id],p=patterns.find(p=>p.id===id);if(!d||!p)return '';
 const W=440,H=230,left=24,right=416,top=35,bottom=150,volTop=174,volBottom=207;
 const min=Math.min(...d.bars.map(b=>b[2])),max=Math.max(...d.bars.map(b=>b[1]));
 const scale=(max-min)||1,y=v=>top+(max-v)/scale*(bottom-top),dx=(right-left)/10,x=i=>left+(i+.5)*dx;
 const maxVolume=Math.max(...d.bars.map(b=>b[4]));
 let svg=`<figure class="pattern-figure"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${p.name}: ภาพอธิบายจำลองแท่งเทียนและ Volume"><title>${p.name} — ภาพอธิบายจำลอง ไม่ใช่ข้อมูลตลาดจริง</title><desc>${d.note}</desc><rect width="${W}" height="${H}" rx="7" fill="#0b111a"/><text x="16" y="18" fill="#98a6bc" font-size="11" font-family="sans-serif">PRICE · relative scale</text><text x="16" y="169" fill="#98a6bc" font-size="11" font-family="sans-serif">Volume</text>`;
 for(let k=0;k<4;k++){const yy=top+k*(bottom-top)/3;svg+=`<line x1="16" x2="424" y1="${yy}" y2="${yy}" stroke="#26303e" stroke-dasharray="3 5"/>`;}
 const marked=[d.signal,d.test,d.pair].filter(i=>i!==undefined);
 for(const i of marked)svg+=`<rect x="${x(i)-dx*.48}" y="25" width="${dx*.96}" height="185" rx="3" fill="#e6bb65" opacity="${i===d.signal?'.12':'.05'}"/><line x1="${x(i)}" x2="${x(i)}" y1="25" y2="210" stroke="#e6bb65" stroke-dasharray="3 4" opacity=".4"/>`;
 d.bars.forEach(([o,h,l,c,v],i)=>{const xx=x(i),color=c>=o?'#42d6ad':'#ed737e';svg+=`<line x1="${xx}" x2="${xx}" y1="${y(h)}" y2="${y(l)}" stroke="${color}" stroke-width="2"/><rect x="${xx-9}" y="${y(Math.max(o,c))}" width="18" height="${Math.max(2,Math.abs(y(o)-y(c)))}" fill="${color}"/><rect x="${xx-9}" y="${volBottom-v/maxVolume*(volBottom-volTop)}" width="18" height="${v/maxVolume*(volBottom-volTop)}" fill="${color}" opacity=".7"/>`;});
 const signalLabel=d.test!==undefined?(id==='failed-test'?'FAILED':'RESPONSE'):'SIGNAL';
 svg+=`<text x="${x(d.signal)}" y="222" fill="#e6bb65" font-size="10" text-anchor="middle" font-family="sans-serif">${signalLabel}</text>`;
 if(d.test!==undefined)svg+=`<text x="${x(d.test)}" y="222" fill="#98a6bc" font-size="10" text-anchor="middle" font-family="sans-serif">TEST</text>`;
 if(d.pair!==undefined)svg+=`<text x="${x(d.pair)}" y="222" fill="#98a6bc" font-size="10" text-anchor="middle" font-family="sans-serif">BAR 1</text>`;
 return svg+`</svg><figcaption><span class="gold">ภาพอธิบายจำลอง · ไม่ใช่ข้อมูลตลาดจริง</span><span>${d.note}</span></figcaption></figure>`;
}
