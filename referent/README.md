# Samathi Clock (ต้นแบบอ้างอิง / referent)

นาฬิกาและตัวจับเวลาสำหรับการปฏิบัติสมาธิ (PWA — ติดตั้งและใช้งานได้แบบออฟไลน์)

> โฟลเดอร์นี้เป็น **ต้นแบบอ้างอิง** ของแอป Tomato — ปกติไม่แก้ไข ใช้เป็นแบบด้าน UI/interaction
> ภาพรวม repo ดูที่ [../README.md](../README.md)

## โครงสร้างโปรเจกต์

```
.
├── index.html              # หน้า HTML หลัก + meta สำหรับ PWA
├── vite.config.js          # ตั้งค่า Vite + vite-plugin-pwa (service worker, manifest)
├── public/                 # ไอคอน PWA (192/512/maskable/apple-touch) + favicon
└── src/
    ├── main.jsx            # entry point ของ React
    ├── App.jsx             # หน้าจอหลัก (SamathiClock)
    ├── components/
    │   └── AnalogClock.jsx # นาฬิกาอนาล็อก SVG
    └── lib/
        ├── constants.js    # MODES, STORAGE_KEY
        ├── format.js       # formatTime()
        ├── audio.js        # เสียงแจ้งเตือน (Web Audio API)
        └── storage.js      # โหลด/บันทึก localStorage
```

## คำสั่ง

```bash
npm install      # ติดตั้ง dependencies
npm run dev      # เปิด dev server (http://localhost:5173)
npm run build    # build production ลงโฟลเดอร์ dist/
npm run preview  # เปิด production build เพื่อทดสอบ PWA/service worker
```

## สำหรับ AI agent / ผู้ร่วมพัฒนา

- [../CLAUDE.md](../CLAUDE.md) — คู่มือหลักระดับ repo (agent อ่านอัตโนมัติ)
- [../AGENTS.md](../AGENTS.md) — จุดเข้ามาตรฐานสำหรับ agent ข้าม tool
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — สถาปัตยกรรมและ data flow ของต้นแบบ
- [docs/TASKS.md](docs/TASKS.md) — กระดานงานของต้นแบบ
