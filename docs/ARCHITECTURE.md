# สถาปัตยกรรม (Architecture)

## ภาพรวม

Samathi Clock เป็น **single-page React app** ไม่มี backend
ข้อมูลทั้งหมดอยู่ฝั่ง client (`localStorage`) จึงทำงานแบบ offline ได้เต็มรูปแบบเมื่อติดตั้งเป็น PWA

```
┌─────────────────────────────────────────────┐
│ index.html  (meta PWA, ฟอนต์ Sarabun)         │
│   └─ src/main.jsx  (createRoot)               │
│        └─ src/App.jsx  <SamathiClock/>        │
│             ├─ components/AnalogClock.jsx     │
│             └─ lib/ (constants, format,       │
│                      audio, storage)          │
└─────────────────────────────────────────────┘
        ▲                         ▲
        │ precache + SW           │ localStorage
   vite-plugin-pwa            (stats + minutes)
```

## เลเยอร์

### 1. UI (`src/App.jsx`, `src/components/`)
- `App.jsx` ถือ state ทั้งหมดและ layout — เป็น component เดียวที่มี state
- `AnalogClock.jsx` เป็น presentational ล้วน รับ `date` แล้ววาด SVG (ไม่มี state)

### 2. Logic ที่ไม่ใช่ UI (`src/lib/`)
แยกออกมาเพื่อทดสอบง่ายและ reuse ได้:
- `constants.js` — `MODES` (4 โหมดสมาธิ) และ `STORAGE_KEY`
- `format.js` — แปลงวินาทีเป็นข้อความเวลา
- `audio.js` — สร้างเสียง beep ด้วย Web Audio API (ไม่พึ่งไฟล์ → offline ได้)
- `storage.js` — อ่าน/เขียน `localStorage` แบบ try/catch

### 3. PWA layer (`vite.config.js` + `public/`)
- `VitePWA` generate `sw.js` (service worker) + `manifest.webmanifest` ตอน build
- precache: ไฟล์ JS/CSS/HTML/รูป/ฟอนต์ ทั้งหมด (`workbox.globPatterns`)
- `navigateFallback: index.html` → เปิดแอปได้แม้ offline
- runtime cache: ฟอนต์ Sarabun จาก Google Fonts (CacheFirst) → ภาษาไทยแสดงผลตอน offline

## Data flow

### State หลักใน App.jsx
- `now` — เวลาปัจจุบัน อัปเดตทุก 1 วิ (ป้อนให้นาฬิกา + แสดงวันที่)
- `timers[]` — สถานะแต่ละโหมด: `{ minutes, remaining, running, done }`
- `stats[]` — ประวัติการปฏิบัติที่ทำครบ
- UI state: `showStats`, `sleepAlert`, `editIdx`, `editVal`

### การ persist
```
โหลด:  loadStored() ตอน init state  ->  ใช้ค่า saved (minutes, stats) ถ้ามี
บันทึก: useEffect([stats, timers]) -> saveStored({ stats, minutes })
```
เก็บเฉพาะ `stats` และ `minutes` ต่อโหมด ไม่เก็บสถานะ running/remaining (timer เริ่มใหม่เมื่อเปิดแอป)

### วงจร timer
1. `startTimer(idx)` — จด `Date.now()`, ตั้ง `setInterval` 1 วิ
2. ทุกวินาที `remaining -= 1`
3. เมื่อหมด — หยุด interval, `done = true`, เล่น `playDone`, บันทึก stat (คำนวณ elapsed จาก timestamp)

> ข้อจำกัดที่รู้: นับด้วย `setInterval` ทำให้เวลาเพี้ยนถ้าเบราว์เซอร์ throttle แท็บที่ไม่ active — ดู TASKS.md

## หลักการออกแบบที่ต้องรักษา
- **Offline-first**: ห้ามเพิ่ม runtime dependency ที่ต้องเรียก network
- **ไม่มี backend**: ข้อมูล user อยู่ใน localStorage เท่านั้น (ระวังเรื่อง migration ของ schema)
- **แยก concern**: UI ใน components/, logic ใน lib/
