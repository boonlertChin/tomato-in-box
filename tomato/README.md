# Tomato

แอปตัวจริงของโปรเจกต์นี้ — **Time Slotting + Pomodoro Timer** (PWA, offline-first)
scaffold จากดีไซน์ `Pomodoro Timer.dc.html` (claude.ai/design)

ใช้ [referent/](../referent/) (Samathi Clock) เป็นต้นแบบด้าน UI, interaction และแนวทาง PWA/offline

## ฟีเจอร์

- **กระดาน Time Slotting** — แผง TO-DO ลากการ์ดงานไปวางในช่วงเวลา (slot) หรือกดปุ่มเลือก slot ได้
  - ส่งงานเข้า slot แล้วระบบเติมงาน "พัก" ต่อท้ายให้อัตโนมัติ
  - เพิ่ม/แก้เวลาช่วง (ข้ามพักเที่ยง 12:00 ให้)
- **Pomodoro Timer** (overlay) — โฟกัส 25 นาที / พัก 5 นาที สลับช่วงอัตโนมัติ พร้อมวงแหวนนับถอยหลัง
  - ปุ่มเสียงทดสอบ, รีเซ็ต, เตือนหลับ (ส่งเสียงทุก 5 นาที) และสถิติรายวัน
- เก็บกระดานและสถิติลง `localStorage` (สถิติรีเซ็ตเมื่อขึ้นวันใหม่)

## โครงสร้าง

```
tomato/
├── index.html              # HTML + meta PWA (ฟอนต์ IBM Plex, ธีมมืดเขียว-น้ำเงิน)
├── vite.config.js          # Vite + vite-plugin-pwa (service worker, manifest)
├── package.json
├── public/                 # ไอคอน PWA + favicon
└── src/
    ├── main.jsx            # entry point
    ├── App.jsx             # ประกอบกระดาน + overlay ตัวจับเวลา
    ├── components/         # UI ใช้ซ้ำ: TagBadge, icons
    ├── features/
    │   ├── board/         # Board, TodoPanel, TimeSlot
    │   └── timer/         # PomodoroTimer
    ├── hooks/             # useBoard (กระดาน), usePomodoro (ตัวจับเวลา)
    └── lib/               # logic ที่ไม่ใช่ UI: constants, storage, format, slots, audio
```

## หลักการที่ยกมาจาก referent
- **Offline-first** — ทำงานได้เต็มที่แม้ไม่มีเน็ต (PWA + localStorage, ไม่มี backend)
- **แยก concern** — UI ใน `components/`/`features/`, logic ใน `lib/`, สถานะที่ใช้ซ้ำใน `hooks/`
- ข้อความ UI/คอมเมนต์เป็นภาษาไทย, โค้ด/identifier เป็นภาษาอังกฤษ

## คำสั่ง

```bash
cd tomato
npm install
npm run dev
npm run build
npm run preview   # ทดสอบ PWA/offline
```
