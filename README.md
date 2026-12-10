<div align="center">

# VSA Training Lab

### อ่านแรง · เข้าใจบริบท · ฝึกตัดสินใจก่อนเห็นอนาคต

สนามฝึก **Volume Spread Analysis** ภาษาไทย สำหรับเรียนรู้จากกราฟแท่งเทียนและ Volume

**18 Pattern Lessons · Blind Recognition · Bar Replay · CSV Import**

[เริ่มใช้งาน](#เริ่มใช้งาน) · [ภาพหน้าจอ](#ภาพหน้าจอ) · [คู่มือฉบับเต็ม](docs/TECHNICAL-GUIDE.md) · [ผลการทดสอบ](docs/VALIDATION.md)

</div>

---

## ฝึกอ่านตลาดอย่างมีเหตุผล

VSA Training Lab ช่วยให้ผู้เรียนประเมินสิ่งที่เกิดขึ้นบนกราฟด้วยตัวเองก่อนเปิดดูแท่งถัดไป เริ่มจาก Background แล้วเชื่อมโยง Volume, Spread และ Closing Position เพื่อเสนอสมมติฐาน พร้อมทบทวนเมื่อผลลัพธ์ไม่เป็นไปตามที่คาด

ออกแบบสำหรับผู้ใช้ภาษาไทย โดยคงศัพท์ต้นฉบับภาษาอังกฤษ ใช้ Dark Mode และ Google Fonts **Noto Sans Thai** เพื่อให้อ่านกราฟและบทเรียนได้ต่อเนื่อง

> **สถานะข้อมูล:** ไม่มีข้อมูล NQ/MNQ จริงบรรจุใน repository นำเข้า OHLCV 1 นาทีจากผู้ให้บริการที่คุณมีสิทธิ์ใช้งานได้ หรือทดลองระบบด้วยข้อมูลจำลองที่ติดป้ายชัดเจน ภาพหน้าจอด้านล่างใช้ข้อมูลจำลอง ไม่ใช่หลักฐานผลการซื้อขาย

## ภาพหน้าจอ

### Training Lab — ประเมินก่อนเปิดอนาคต

กราฟ Candlestick และ Volume ธรรมดา พร้อมแบบประเมินด้านข้าง ล็อกคำตอบก่อนเริ่ม Replay เพื่อแยกการอ่านสัญญาณออกจากการมองย้อนกลับ

![Training Lab ใน Dark Mode พร้อมกราฟข้อมูลจำลองและแบบประเมิน VSA](docs/images/training-lab.png)

### Pattern Academy — เรียนรู้ด้วยภาพและเหตุผล

บทเรียนใช้ศัพท์อังกฤษพร้อมคำอธิบายไทย มีภาพประกอบ Candlestick/Volume ไฮไลต์แท่งสำคัญ และอธิบายทั้ง Confirmation กับ Invalidation

![บทเรียน No Demand พร้อมภาพประกอบจำลอง เงื่อนไข บริบท และจุดล้มเหลว](docs/images/pattern-academy.png)

*ภาพประกอบใน Academy เป็น schematic สำหรับอธิบายแนวคิด ไม่ใช่ข้อมูลตลาดจริง*

## เครื่องมือในสนามฝึก

| เครื่องมือ | สิ่งที่ได้ฝึก |
| --- | --- |
| **Pattern Academy** | ศึกษา 18 รูปแบบ พร้อมภาพ เงื่อนไข บริบท และข้อจำกัด |
| **Blind Recognition** | จำแนกสิ่งที่เห็นโดยไม่เปิดเผยอนาคต ยอมรับกรณี Ambiguous และ No clear setup |
| **Market Reading** | ประเมิน Strength, Weakness หรือ Neutral ร่วมกับเหตุผลรายองค์ประกอบ |
| **Bar Replay** | หลังส่งคำตอบ เปิดอนาคตทีละแท่งหรือดูต่อเนื่อง 5 แท่ง |
| **Failed Patterns** | ศึกษากรณีล้มเหลวย้อนหลัง แยกจากการทดสอบแบบ Blind |
| **Performance & Review** | ดูคะแนนรายทักษะ แยก Blind/Guided และทบทวน snapshot ของโจทย์เดิม |
| **Data & Sources** | นำเข้า CSV พร้อมบันทึกที่มา สัญญา Session และ SHA-256 ของไฟล์ |

คะแนนการอ่านรูปแบบและผลคาดการณ์ทิศทางหลัง 5 แท่งแยกจากกัน ข้อความอธิบายเหตุผลของผู้เรียนเก็บไว้ทบทวนด้วยตนเอง ให้ผู้เรียนทบทวนด้วยตนเอง

## เริ่มใช้งาน

### Windows — เปิดเป็นหน้าต่างแอป

1. ติดตั้ง **Node.js 22 ขึ้นไป**
2. ดาวน์โหลด repository ผ่าน **Code → Download ZIP** แล้วแตกไฟล์
3. ดับเบิลคลิก **`Open-VSA-Lab.cmd`**

ตัวเปิดจะเริ่มเซิร์ฟเวอร์ภายในเครื่อง รอจนพร้อม แล้วเปิด Microsoft Edge เป็นหน้าต่างแอป หากไม่มี Edge จะใช้เบราว์เซอร์ปกติ การเปิดซ้ำใช้เซิร์ฟเวอร์เดิม

เมื่อต้องการหยุดเซิร์ฟเวอร์ ให้เปิด **`Stop-VSA-Lab.cmd`** การปิดหน้าต่างแอปอย่างเดียวไม่ได้หยุดเซิร์ฟเวอร์

### เปิดผ่าน Terminal

```sh
git clone https://github.com/tomatoz1/vsa-lession.git
cd vsa-lession
npm start
```

จากนั้นเปิด **http://localhost:4173** ตัวแอปไม่ต้องติดตั้งแพ็กเกจเพิ่มเติมเพื่อใช้งานปกติ

## นำเข้าข้อมูล NQ / MNQ ของคุณ

เปิด **Data & Sources** แล้วระบุ Instrument, สัญญา, ผู้ให้บริการ, Session และวิธีต่อสัญญา ก่อนเลือกไฟล์ CSV ที่มีคอลัมน์ต่อไปนี้:

```csv
timestamp,open,high,low,close,volume
```

- Timestamp ใช้ ISO 8601 พร้อม `Z` หรือ UTC offset เช่น `2025-01-02T09:30:00-05:00`
- ข้อมูลเรียงจากเก่าไปใหม่ ราคา OHLC ต้องสอดคล้องกัน และ Volume เป็นจำนวนเต็มไม่ติดลบ
- อย่างน้อย 40 แท่ง ต้องมีช่วงต่อเนื่องเพียงพอสำหรับบริบทและผลลัพธ์อีก 5 แท่ง
- ไม่เติมแท่งที่ขาด ไม่แปลง NQ เป็น MNQ และไม่รับรองความแท้ของข้อมูลจากชื่อไฟล์หรือ Hash

ข้อมูลและประวัติฝึกเก็บในเบราว์เซอร์ของผู้ใช้ ไม่มีการอัปโหลด CSV ไปยังเซิร์ฟเวอร์ของแอป การล้างข้อมูลเว็บไซต์หรือเปลี่ยนเบราว์เซอร์อาจทำให้ไม่เห็นข้อมูลเดิม ควรส่งออกประวัติ JSON เพื่อสำรอง

## หลักสูตรและกรอบการตีความ

ชุดเรียนรู้ครอบคลุม Stopping Volume, Selling/Buying Climax, No Demand, No Supply, Testing Supply, Successful/Failed Test, Upthrust, Shakeout, Bottom/Top/Two Bar Reversal, Absorption Volume, Effort to Rise/Fall, End of a Rising Market และ Test in a Rising Market

**Wyckoff และ AMT แสดงเป็นแนวคิดเสริมคนละกลุ่ม** เพื่อไม่ให้สับสนระหว่างรูปแบบระดับแท่ง โครงสร้างตลาด และกรอบการประมูล

รายการ 18 รูปแบบเป็นชุดเรียบเรียงใหม่จากบริบทโครงการ ยังไม่ได้ตรวจเทียบครบกับ PDF Professional Edition เดิม และไม่ใช่บัญชีรูปแบบมาตรฐานสากลที่มีจำนวนตายตัว

> Labels ของแอปเป็น **rule-based candidates** สำหรับฝึก ไม่ใช่ข้อเท็จจริงตลาดหรือคำแนะนำซื้อขาย เกณฑ์ยังไม่ได้สอบเทียบกับ expert labels บน NQ 1 นาที และไม่มี Backtest ที่พิสูจน์ความสามารถทำกำไร

## สำหรับผู้พัฒนา

ใช้ **HTML · CSS · JavaScript ES Modules · SVG · IndexedDB · localStorage** ไม่มี runtime JavaScript dependency และไม่มีระบบส่งคำสั่งซื้อขาย

```sh
npm ci
npm test
npm run build
```

Browser acceptance ใช้ Microsoft Edge ผ่าน Playwright โดยเปิด `npm start` ไว้อีกหน้าต่าง แล้วรัน:

```sh
node tests/browser.mjs
```

ทดสอบล่าสุด: **13 automated tests ผ่าน** พร้อมตรวจการใช้งานใน Edge ที่ขนาด Desktop และ Mobile viewport รวมถึงตัวเปิด Windows, การเปิดซ้ำ และการหยุดเซิร์ฟเวอร์ ดูขอบเขตที่ทดสอบจริงใน [Validation Report](docs/VALIDATION.md)

## เอกสารเพิ่มเติม

- [คู่มือข้อมูล เกณฑ์คะแนน และข้อจำกัดเชิงเทคนิค](docs/TECHNICAL-GUIDE.md)
- [รายงานการทดสอบและขอบเขตการตรวจสอบ](docs/VALIDATION.md)
- [TradeGuider — Signs of Strength](https://www.tradeguider.com/hubfs/Website%20PDFs%20(Downloadables)/VSA%20Signs%20of%20strength.pdf)
- [TradeGuider — Signs of Weakness](https://www.tradeguider.com/hubfs/Website%20PDFs%20(Downloadables)/VSA%20Signs%20of%20weakness.pdf)

---

จัดทำเพื่อการศึกษา ไม่ใช่ผลิตภัณฑ์หรือหลักสูตรที่ได้รับการรับรองจาก TradeGuider และไม่มีการรับรองผลตอบแทนจากการซื้อขาย

