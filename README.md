# VSA Training Lab — Thai Learning Edition

แอปฝึกอ่าน Volume Spread Analysis แบบ dark mode ใช้ Google Fonts Noto Sans Thai พร้อมศัพท์อังกฤษและคำอธิบายไทย ใช้ browser-local HTML/CSS/JavaScript ไม่มี runtime dependency หรือระบบซื้อขาย

## เปิดใช้งานบน Windows

ติดตั้ง Node.js 22 ขึ้นไป แล้วดับเบิลคลิก `Open-VSA-Lab.cmd` ตัวเปิดจะเริ่มเซิร์ฟเวอร์แบบซ่อนหน้าต่าง รอจนพร้อม แล้วเปิด Edge เป็นหน้าต่างแอป หากไม่มี Edge จะใช้เบราว์เซอร์ปกติ การเปิดซ้ำใช้เซิร์ฟเวอร์เดิม ไม่เริ่มซ้อนหรือเปิดเว็บก่อนเซิร์ฟเวอร์พร้อม หากขาด Node หรือพอร์ตถูกโปรแกรมอื่นใช้จะแสดงข้อความแจ้ง

บนเครื่องที่จัดทำงานนี้มี shortcut `VSA Training Lab` บน Desktop และ `Open-VSA-Training-Lab.cmd` ในโฟลเดอร์ AUCTION TRADE ให้แล้ว Shortcut อ้างอิงตำแหน่งปัจจุบัน หากย้ายโฟลเดอร์ให้ใช้ไฟล์ `.cmd` ภายในโฟลเดอร์แทน

ปิดหน้าต่างแอปได้ตามปกติ เซิร์ฟเวอร์ภายในเครื่องยังทำงานอยู่ ให้ดับเบิลคลิก `Stop-VSA-Lab.cmd` เมื่อต้องการหยุด โดยตัวปิดตรวจว่าเป็นเซิร์ฟเวอร์จากโฟลเดอร์นี้ก่อนปิด ไม่ปิดโปรแกรมอื่นที่ใช้พอร์ตเดียวกัน

ใช้ `npm start` เมื่อต้องการดู log และเปิด http://localhost:4173 ด้วยตนเอง กด Ctrl+C เพื่อหยุด ข้อมูลในแอป local และเว็บที่เผยแพร่เป็นคนละ origin/เบราว์เซอร์ จึงไม่แชร์ประวัติการฝึกอัตโนมัติ

สำหรับ static hosting ให้นำไฟล์ใน `dist/` ขึ้นเว็บผ่าน HTTPS ใช้งานจาก `file://` โดยตรงไม่ได้ เพราะใช้ ES modules และ IndexedDB

## เริ่มฝึก

1. หน้าแรกไม่มีข้อมูลตลาดจริง เลือก Data & Sources เพื่อนำเข้า CSV หรือยินยอมเปิดข้อมูลจำลอง
2. ระบุ NQ/MNQ, สัญญาจริง, ผู้ให้บริการ, session และการต่อสัญญา แล้วเลือกไฟล์ ISO 8601 OHLCV 1 นาที
3. ประเมินรูปแบบ, Strength/Weakness/Neutral, Background, Effort, Result, Close, Confirmation และทิศทาง Close อีก 5 แท่ง พร้อมจดเหตุผล
4. ส่งคำตอบเพื่อล็อกการประเมินก่อนเปิดอนาคต เปิดทีละแท่งหรือ replay 5 แท่ง แล้วดูผลแยกจากคะแนน rubric
5. ดู Performance แยก Blind/Guided และ Review Mistakes เพื่อเปิด snapshot เดิมโดยไม่คิดคะแนนซ้ำ ส่งออกประวัติ JSON เพื่อเก็บสำรอง

## สถานะข้อมูลและที่มา

**ไม่มีข้อมูล NQ/MNQ จริงบรรจุมาในแอปนี้** ชุด demo 480 แท่งสร้างจาก seeded pseudorandom generator เป็นรูปแบบราคา NQ-like เท่านั้น ไม่ได้มาจาก exchange และไม่ใช่ตัวอย่างที่พิสูจน์ประสิทธิภาพการเทรด

ตรวจแหล่งข้อมูลเมื่อ 10 ธันวาคม 2026:

- [Databento Quickstart](https://databento.com/docs/quickstart): ต้องใช้ API key; มี historical futures และ OHLCV เลือก GLBX.MDP3 / `ohlcv-1m` และสัญญาให้ถูกต้อง การเข้าถึง/ค่าใช้จ่ายขึ้นกับบัญชีและสิทธิ์ ผู้ใช้ดาวน์โหลดจากบัญชีของตนแล้วแปลงชื่อ `ts_event` เป็น `timestamp` ก่อนนำเข้า ไม่ควรใส่ API key ในเว็บนี้
- [CME DataMine](https://www.cmegroup.com/datamine.html): แหล่งข้อมูลย้อนหลังอย่างเป็นทางการ [API](https://www.cmegroup.com/datamine/datamine-api.html) ใช้เข้าถึงข้อมูลที่ซื้อแล้ว ยังไม่ได้ยืนยันชุด NQ/MNQ นาทีที่ดาวน์โหลดและแจกจ่ายได้โดยไม่ล็อกอิน
- Broker export: ตรวจว่าเป็น trade volume ของสัญญานั้นจริง ไม่ใช่ CFD/tick volume ตรวจเวลาของ bar (เริ่ม/จบ), session และ roll policy ด้วยตัวเอง

ไม่ได้ซื้อข้อมูล ใช้บัญชีผู้ใช้ หรือดาวน์โหลดจากแหล่งไม่ทราบสิทธิ์ ไฟล์ user CSV มีสถานะ **ยังไม่ยืนยันแหล่งอิสระ** เสมอ ชื่อแหล่งข้อมูลเป็นสิ่งที่ผู้ใช้ระบุ ไม่ใช่การตรวจรับรอง แอปเก็บ filename, SHA-256 ของไฟล์, source, contract, session, roll, import timestamp และช่วงข้อมูล Hash ระบุไฟล์เท่านั้น ไม่ยืนยันความแท้

NQ และ MNQ มี volume ของตนเอง ห้ามเปลี่ยนชื่อ instrument แล้วอ้างว่าเป็นข้อมูลเดียวกัน Continuous futures และ contract roll อาจสร้าง discontinuity ที่กฎอ่านผิดได้

## CSV contract

Header: `timestamp,open,high,low,close,volume` รับคอลัมน์อื่นเพิ่มได้แต่ไม่ใช้ คอลัมน์ required ห้ามซ้ำ รองรับ quoted fields และ UTF-8 BOM

Timestamp ต้องเป็น ISO 8601 พร้อม `Z` หรือ UTC offset วินาที 00 เช่น `2025-01-02T09:30:00-05:00` (ตัวอย่างรูปแบบเวลาเท่านั้น) แสดงกราฟเป็น UTC ไม่เดาเขตเวลาจากเครื่อง ไม่รับ local timestamp ที่ไม่มี timezone

เรียงจากเก่าไปใหม่ ห้ามเวลาซ้ำ ไม่เรียงใหม่ให้เงียบ ๆ ราคาต้องเป็นบวกและ OHLC สอดคล้องกัน Volume เป็นจำนวนเต็มไม่ติดลบ รวม zero-volume bars ได้แต่ไม่เติมแท่งที่หาย

สูงสุด 20 MB / 200,000 แท่ง อย่างน้อย 40 แท่ง ต้องมีช่วงต่อเนื่อง 31 แท่งบริบท/สัญญาณ และอีก 5 แท่งสำหรับ outcome ไม่สร้างโจทย์ข้าม gap ไม่ทำ resample ไม่รองรับหลายสัญญาในไฟล์เดียว ไม่ตรวจ tick size/ชนิด volume/สิทธิ์ใช้งานให้อัตโนมัติ

## ชุดเรียนรู้ 18 รูปแบบ

**รายการเรียบเรียงใหม่ ยังไม่ได้ตรวจเทียบครบกับ PDF Professional Edition เดิม** แชตอ้างถึง 18 รูปแบบแต่ไม่แสดงรายการทั้งหมด และลิงก์ `sandbox:/mnt/data/...pdf` ไม่ใช่ไฟล์ที่มีให้เข้าถึงในงานนี้

Stopping Volume; Selling Climax; Buying Climax; No Demand; No Supply; Testing Supply; Successful Test; Failed Test; Upthrust; Shakeout; Bottom Reversal; Top Reversal; Two Bar Reversal; Absorption Volume; Effort to Rise; Effort to Fall; End of a Rising Market; Test in a Rising Market.

ทุกหัวข้อมีภาพประกอบแท่งเทียนและ Volume ทั้งการ์ดและหน้ารายละเอียด ไฮไลต์แท่งสำคัญ พร้อมคำอธิบายไทย ภาพเป็น schematic ที่วาดขึ้นเพื่ออธิบาย ไม่ใช่ข้อมูลตลาดจริง ทุกหัวข้อมีความหมาย เงื่อนไขฝึก บริบท การยืนยัน และจุดล้มเหลว แยก broader Wyckoff (Accumulation/Distribution, SC–AR–ST, Spring/UTAD, SOS/SOW, LPS/LPSY, Cause and Effect) และ AMT (Acceptance/Rejection, Balance/Imbalance, Value/POC) ชัดเจน ไม่แอบอ้างว่าทุกหัวข้อเป็น VSA pattern และไม่สร้าง profile จากข้อมูลที่ไม่มี

อ้างอิงหลักการจาก [TradeGuider Strength](https://www.tradeguider.com/hubfs/Website%20PDFs%20(Downloadables)/VSA%20Signs%20of%20strength.pdf) และ [Weakness](https://www.tradeguider.com/hubfs/Website%20PDFs%20(Downloadables)/VSA%20Signs%20of%20weakness.pdf) เรียบเรียงใหม่ ไม่ใช่ผลิตภัณฑ์/หลักสูตรรับรองจากผู้เผยแพร่

## การให้คะแนนและข้อจำกัด

- Candidates ใช้เฉพาะข้อมูลถึงแท่งโจทย์ ค่าเฉลี่ย volume/spread จาก 20 แท่งก่อน ไม่รวมแท่งโจทย์; background จาก drift 10 แท่งก่อน แบ่ง ±1.5× spread เฉลี่ย
- Low volume <0.75×, high ≥1.6×, climax ≥2.2×; narrow spread ≤0.8×, wide ≥1.35×; close low ≤30% / high ≥70% เกณฑ์เหล่านี้ตั้งขึ้นเพื่อฝึก **ไม่ใช่ตัวเลขมาตรฐานสากลที่พิสูจน์แล้วบน NQ**
- Up/Down Bar เทียบ Close ก่อนหน้า แยกจากสีแท่งเทียบ Open–Close
- No Demand/No Supply เป็น bar signature ได้โดยยังไม่สรุปทิศทาง rubric จะ Neutral ถ้าไม่มี background ลง/ขึ้นตามลำดับ; Test ที่ไม่มี background ขึ้นยังไม่ถือ Strength โดยลำพัง
- รูปแบบซ้อนกันรับได้หลายคำตอบและ Ambiguous ถ้ามีหลาย candidate; No clear setup ใช้เมื่อไม่เข้าเกณฑ์ กฎอาจพลาดสัญญาณที่คนอ่านเห็นได้ Candidate ที่ระบุ neutral ไม่หักล้าง candidate ที่มีทิศชัด แต่ strength กับ weakness ที่ขัดกันให้ neutral
- คะแนน 7 ทักษะเทียบกับเกณฑ์ของแอป ไม่ใช่ expert labels ข้อความเหตุผลเก็บไว้ทบทวน ไม่ได้ตรวจด้วย AI หรือครู
- Successful/Failed Test ติดป้ายเมื่อเห็นแท่งตอบสนองแล้ว ไม่เปลี่ยนป้าย test ย้อนหลัง Confirmation ของสัญญาณอื่นยัง pending ตาม rubric ง่ายนี้ ไม่ใช่ระบบตรวจยืนยันทุกโครงสร้างอัตโนมัติ
- Forecast ประเมิน Close +5 แท่ง แยกจาก recognition: flat ถ้าผลต่าง ≤0.25× spread เฉลี่ยก่อนสัญญาณ ไม่ได้ให้คะแนนจนเปิดครบ ไม่ใช่ P&L/backtest
- Failed Patterns ใช้อนาคตอย่างเปิดเผยเพื่อค้นกรณีศึกษา: Strength มี Close หลังสัญญาณต่ำกว่า signal low หรือ Weakness มี Close สูงกว่า signal high ภายใน 5 แท่ง ไม่ใช้ filter นี้คัด Blind test
- ไม่มี footprint, bid/ask delta, ตัวตนผู้เล่น, ข่าว หรือ Wyckoff phase classification จึงไม่สรุปสาเหตุที่พิสูจน์จาก OHLCV ไม่ได้
- ไม่มีการปรับ intraday seasonality ของ volume และไม่มี expert calibration; ทักษะรวม Demo และ CSV แต่แสดงจำนวนแต่ละแหล่งและแยก Blind/Guided

## การเก็บข้อมูล

IndexedDB เก็บ active dataset หนึ่งชุด การนำเข้าใหม่หรือเลือก demo แทนที่ active dataset ในเบราว์เซอร์ ประวัติใช้ localStorage พร้อม snapshot ต่อโจทย์และเก็บล่าสุด 1,000 โจทย์เท่าที่ quota อนุญาต เมื่อเต็มจะแจ้งเตือนให้ export ประวัติเพื่อสำรอง การเปิด review ไม่เขียนทับ active dataset ที่บันทึก ไม่เพิ่มคะแนนซ้ำ

ไม่มี cloud sync หรือ account profile การล้างข้อมูลเว็บไซต์/เปลี่ยน browser/เปลี่ยน origin ทำให้ไม่เห็นข้อมูลเดิม หาก storage ถูกปิดกั้นหรือเต็ม การบันทึกอาจล้มเหลวและจะแจ้งผู้ใช้ Google Fonts ต้องใช้อินเทอร์เน็ต มี sans-serif fallback

## ตรวจสอบ

`npm test` — 12 Node test cases ครอบคลุม CSV ที่ผิด, timezone, calendar, gap, deterministic demo, causal future independence, pattern overlap, test success/failure timing, 18 candidate fixtures, contextual neutral และภาพประกอบ 18 รูปแบบ

`npm run build` — ตรวจไฟล์ static, ภาษา/ฟอนต์ และ syntax ทุกโมดูล ไม่มี bundler

`npm ci` แล้ว `node tests/browser.mjs` — ต้องมี Microsoft Edge ในเครื่องและเปิด `npm start` อยู่ ตรวจ browser acceptance ตาม `docs/VALIDATION.md`

ไม่ได้ทดสอบด้วยข้อมูล NQ/MNQ จริง จึงยังไม่รับรองความแม่นของ labels หรือประสิทธิภาพซื้อขาย
