# Tomato

แอปตัวจริงของโปรเจกต์นี้ (โฟลเดอร์นี้ยังเป็น **โครงเปล่า** — รอ scaffold โค้ดในขั้นถัดไป)

ใช้ [referent/](../referent/) (Samathi Clock) เป็นต้นแบบด้าน UI, interaction และแนวทาง PWA/offline

## โครงสร้างที่วางแผนไว้

```
tomato/
├── index.html              # HTML + meta PWA
├── vite.config.js          # Vite + vite-plugin-pwa (service worker, manifest)
├── package.json
├── public/                 # ไอคอน PWA + favicon
└── src/
    ├── main.jsx            # entry point
    ├── App.jsx             # ประกอบหน้าจอ + routing (ถ้ามี)
    ├── components/         # คอมโพเนนต์ UI ที่ใช้ซ้ำ
    ├── features/           # แยกตามฟีเจอร์ (timer, stats, settings)
    ├── hooks/              # custom hooks เช่น useTimer
    └── lib/                # logic ที่ไม่ใช่ UI: audio, storage, format, time
```

## หลักการที่ยกมาจาก referent
- **Offline-first** — ทำงานได้เต็มที่แม้ไม่มีเน็ต (PWA + localStorage, ไม่มี backend)
- **แยก concern** — UI ใน `components/`/`features/`, logic ใน `lib/`, สถานะที่ใช้ซ้ำใน `hooks/`
- ข้อความ UI/คอมเมนต์เป็นภาษาไทย, โค้ด/identifier เป็นภาษาอังกฤษ

## คำสั่ง (เมื่อ scaffold แล้ว)

```bash
cd tomato
npm install
npm run dev
npm run build
npm run preview   # ทดสอบ PWA/offline
```
