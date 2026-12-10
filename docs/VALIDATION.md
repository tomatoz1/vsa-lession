# รายงานการตรวจสอบ

## ขอบเขต

Windows, Node.js 24 และ Microsoft Edge ผ่าน Playwright ตรวจทั้งเดสก์ท็อปและหน้าจอกว้าง 390 พิกเซล

- Automated tests 13 ชุด: ตรวจ CSV, timezone, ลำดับเวลา, gaps, causal labels, รูปแบบทั้ง 18, ภาพประกอบ และ health endpoint ของตัวเปิด
- Static build: ตรวจไฟล์ ภาษา ฟอนต์ และ syntax ของ JavaScript
- Browser acceptance: นำเข้า CSV, ล็อกคำตอบก่อนเปิดอนาคต, Replay, คะแนน, Academy, ทบทวนข้อผิดพลาด และเก็บ dataset หลังรีเฟรช
- Windows launcher: ตรวจเปิดหน้าต่างแอปจริง เปิดซ้ำใช้ server PID เดิม และหยุดเฉพาะเซิร์ฟเวอร์จากโฟลเดอร์โปรแกรม

## ข้อจำกัด

ใช้ข้อมูลจำลองในการทดสอบ รวม CSV fixture ไม่ใช่ข้อมูล NQ/MNQ จริง การผ่าน tests ไม่ยืนยันความแม่นของ market labels หรือผลกำไร ยังไม่ได้ตรวจบนโทรศัพท์จริง Safari Firefox หรือข้อมูลขนาดสูงสุด และไม่ได้สอบเทียบกับ expert labels

ข้อความเหตุผลให้ผู้เรียนทบทวนด้วยตนเอง เกณฑ์เป็น rule-based candidates ไม่ใช่ข้อเท็จจริงตลาด รูปแบบทั้ง 18 เป็นชุดเรียนรู้ที่ยังไม่ได้ตรวจเทียบครบกับ PDF Professional Edition

ตัวเปิดต้องใช้ Node.js 22 ขึ้นไป การปิดหน้าต่างแอปไม่หยุดเซิร์ฟเวอร์ ให้ใช้ Stop-VSA-Lab.cmd เมื่อต้องการหยุด
