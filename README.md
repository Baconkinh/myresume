# myresume: Atchara Dangdee's portfolio / คลังผลงาน

เว็บ static สองภาษา (TH/EN) เก็บผลงาน รางวัล และประสบการณ์ เรียง/กรองตามปีได้
A bilingual static site that keeps all works and awards, sortable and filterable by year.

🌐 **ดูเว็บจริง / Live site:** https://baconkinh.github.io/myresume/

## โครงสร้าง / Structure

| ไฟล์ / File | หน้าที่ / Purpose |
|---|---|
| `index.html` | หน้าหลัก / main page |
| `project_*.html` | หน้ารายละเอียดโปรเจกต์ / project detail pages |
| `js/data.js` | **ข้อมูลผลงาน ประสบการณ์ ทักษะ (แก้ไฟล์นี้เพื่อเพิ่มผลงาน)** / all content |
| `js/strings.js` | ข้อความ UI สองภาษา / UI text in two languages |
| `js/config.js` | ตั้งค่า Turnstile + Worker / contact-gate settings |
| `worker/contact-worker.js` | โค้ด Worker ที่ส่งอีเมล/เบอร์หลังตรวจบอท / the backend |
| `images/*.webp` | รูปที่บีบแล้ว / optimized images |

## เพิ่มผลงานใหม่ / Add a work

เปิด `js/data.js` คัดลอกบล็อก `{ ... }` ใน `WORKS` แล้วแก้ `year`, `type` (`project` หรือ `award`), ชื่อและคำอธิบาย `en`/`th`
ใส่รูปไว้ใน `images/` แล้วชี้ `img` ไปที่ไฟล์นั้น ใส่ลิงก์ใบเซอร์ใน `links` (ว่างไว้ = ไม่แสดงปุ่ม)
`year: null` = ยังไม่ทราบปี จะไปอยู่ท้ายสุด

## เปิดระบบติดต่อที่กันบอท / Turn on the bot-protected contact

อีเมลและเบอร์ **ไม่ได้อยู่ในไฟล์ HTML** จะถูกส่งมาหลังผ่าน Cloudflare Turnstile เท่านั้น

1. สมัคร Cloudflare (ฟรี) ที่ dash.cloudflare.com
2. **Turnstile** > Add widget > ใส่โดเมนเว็บของคุณ (เช่น `baconkinh.github.io`) > ได้ **Site key** (สาธารณะ) และ **Secret key** (ลับ)
3. **Workers & Pages** > Create > Worker > วางโค้ดจาก `worker/contact-worker.js` > Deploy
4. ใน Worker > Settings > Variables and Secrets เพิ่ม:
   - `TURNSTILE_SECRET` (Secret) = Secret key ข้อ 2
   - `CONTACT_EMAIL`, `CONTACT_PHONE` = ข้อมูลของคุณ (เลือก Secret)
   - `ALLOWED_ORIGINS` = `https://<ชื่อเว็บคุณ>` (คั่นหลายค่าด้วย comma)
5. แก้ `js/config.js`: ใส่ `TURNSTILE_SITE_KEY` และ `WORKER_URL` (URL ของ Worker) แล้ว push ขึ้น GitHub

ทดสอบในเครื่อง: ใช้ Site key `1x00000000000000000000AA` กับ Secret `1x0000000000000000000000000000000AA` (ผ่านเสมอ)
และเพิ่ม `http://localhost:8000` ใน `ALLOWED_ORIGINS` แล้วรัน `python -m http.server 8000`

**ข้อควรรู้ / Notes**
- Secret key ห้ามใส่ใน `config.js` หรือ git
- อีเมลและเบอร์เก่าที่เคยอยู่ใน git ยังอยู่ในประวัติ commit ถ้ากังวลให้ใช้อีเมลสำหรับสมัครงานแยกต่างหาก
- เอกสารสำคัญ (บัตรประชาชน ทรานสคริปต์) ไม่ควรขึ้นเว็บ ส่งให้บริษัทโดยตรงเมื่อขอ
