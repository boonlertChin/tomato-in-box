# CLAUDE.md

คู่มือสำหรับ AI agent ที่ทำงานบน repo นี้ อ่านไฟล์นี้ก่อนเริ่มงานทุกครั้ง

## ภาพรวมโปรเจกต์

**Samathi Clock** — นาฬิกาและตัวจับเวลาสำหรับการปฏิบัติสมาธิ (ภาษาไทย)
เป็น **PWA** ที่ติดตั้งและทำงานแบบ **offline** ได้ ออกแบบเป็น mobile layout ธีมมืด (กว้างสุด 480px)

- Frontend: React 18 (ไม่มี backend, ข้อมูลทั้งหมดเก็บใน `localStorage`)
- Build: Vite 5 + `vite-plugin-pwa` (service worker + manifest)
- ไม่มี TypeScript, ไม่มี CSS framework — ใช้ inline style

## คำสั่ง

```bash
npm install      # ติดตั้ง dependencies
npm run dev      # dev server  -> http://localhost:5173
npm run build    # build production -> dist/
npm run preview  # ทดสอบ production build (ต้องใช้ตัวนี้ทดสอบ service worker/offline)
```

> ทดสอบฟีเจอร์ PWA/offline ด้วย `npm run preview` เท่านั้น — service worker ทำงานเต็มที่บน production build

## โครงสร้าง

```
index.html              # HTML + meta PWA (theme-color, apple-touch-icon, ฟอนต์ Sarabun)
vite.config.js          # Vite + VitePWA config (manifest, workbox, runtime cache ฟอนต์)
public/                 # ไอคอน PWA (192/512/maskable/apple-touch) + favicon.svg
src/
  main.jsx              # entry point — mount <SamathiClock/>
  App.jsx               # หน้าจอหลัก: state ของ timer/stats, layout ทั้งหมด
  components/
    AnalogClock.jsx     # นาฬิกาอนาล็อก SVG (รับ prop `date`)
  lib/
    constants.js        # MODES (โหมดสมาธิ), STORAGE_KEY
    format.js           # formatTime() — วินาที -> mm:ss / h:mm:ss
    audio.js            # playBeep, playDone (Web Audio API, ไม่มีไฟล์เสียง)
    storage.js          # loadStored, saveStored (localStorage)
docs/
  ARCHITECTURE.md       # รายละเอียดสถาปัตยกรรม + data flow
  TASKS.md              # งานที่รอทำ + ไฟล์ที่แต่ละงานแตะ (ดูก่อนเริ่มงานเสมอ)
```

## Convention

- **โค้ดเป็นภาษาอังกฤษ, ข้อความ UI/คอมเมนต์เป็นภาษาไทย** (ทำตามของเดิม)
- inline style แบบ object เท่านั้น (อย่าเพิ่ง introduce CSS file/framework โดยไม่ถาม)
- logic ที่ไม่ใช่ UI ให้แยกไป `src/lib/` ; คอมโพเนนต์ย่อยไป `src/components/`
- ข้อมูลผู้ใช้ทุกอย่างต้องผ่าน `lib/storage.js` (อย่าเรียก `localStorage` ตรงๆ ในคอมโพเนนต์)
- สีหลัก: พื้นหลัง `#1a1a1a` / header `#263238` / ปุ่มหลัก `#2196F3` / เน้น `#e53935`

## ข้อห้าม / ข้อควรระวัง

- **อย่าแก้** `dist/` หรือ `dev-dist/` (ไฟล์ generate — แก้ที่ source แล้ว build ใหม่)
- อย่าลบ/เปลี่ยน `STORAGE_KEY` โดยไม่มี migration — ข้อมูล user เดิมจะหาย
- ถ้าเพิ่มไฟล์ asset ใหม่ที่ต้องใช้ offline ตรวจว่า `workbox.globPatterns` ใน vite.config.js ครอบคลุม
- รักษาให้ทุกอย่างทำงานได้แบบ offline (อย่าเพิ่ม dependency ที่ต้องเรียก network ตอน runtime)

## การทำงานพร้อมกันหลาย agent

1. ดู [docs/TASKS.md](docs/TASKS.md) ก่อนเริ่ม — เลือกงานที่ยังว่าง, เช็คคอลัมน์ "ไฟล์ที่แตะ" ว่าไม่ชนกับงานที่กำลังทำอยู่
2. ทำงานบน git branch แยกต่อ 1 งาน (เช่น `feat/sleep-alert`)
3. หนึ่งงาน = พยายามอยู่ในไฟล์/โมดูลเดียวให้มากที่สุด เพื่อลด merge conflict
4. แก้ TASKS.md อัปเดตสถานะงานของตัวเองเมื่อเริ่ม/เสร็จ

## งานที่ค้างอยู่ (รู้ไว้)

- ปุ่ม "เตือนหลับ" (`toggleSleepAlert` ใน App.jsx) ยัง toggle state เฉยๆ ไม่มี logic จริง
- timer ใช้ `setInterval` 1 วิ — เวลาจะเพี้ยนถ้าสลับแท็บ/พักจอ (ควรคำนวณจาก timestamp)
- ป้าย "revision" ใน header ดูเป็น placeholder
- เมนู ☰ ยังไม่มีฟังก์ชัน
