# Tomato (tomato-in-box)

Monorepo ของโปรเจกต์ **Tomato** — แอปตัวจริงที่กำลังพัฒนา โดยมี **Samathi Clock** เป็นต้นแบบอ้างอิง

## โครงสร้าง

```
.
├── tomato/                 # ⭐ แอปตัวจริง "Tomato" (อยู่ระหว่างวางโครง)
│   └── README.md           #    โครงสร้างที่วางแผนไว้
│
├── referent/               # 📌 ต้นแบบอ้างอิง: Samathi Clock (PWA React+Vite, รันได้จริง)
│   ├── src/                #    App.jsx, components/, lib/
│   ├── public/             #    ไอคอน PWA
│   ├── vite.config.js
│   ├── package.json
│   └── docs/               #    ARCHITECTURE.md, TASKS.md ของต้นแบบ
│
├── docs/                   # 📄 เอกสารระดับโปรเจกต์ (ของ Tomato)
│   ├── design/             #    เอกสารการออกแบบ (product, ux, ui, adr)
│   └── testing/            #    เอกสารการทดสอบ (strategy, test-plans, reports)
│
├── CLAUDE.md               # คู่มือหลักสำหรับ AI agent (อ่านอัตโนมัติ)
└── AGENTS.md               # จุดเข้ามาตรฐานข้าม tool → ชี้มาที่ CLAUDE.md
```

## เริ่มต้น

แอป `tomato/` ยังเป็นโครงเปล่า — ระหว่างนี้รันต้นแบบเพื่อดูพฤติกรรมที่อ้างอิงได้:

```bash
cd referent
npm install
npm run dev       # http://localhost:5173
npm run preview   # ทดสอบ PWA/offline
```

## เอกสาร

- การออกแบบ Tomato → [docs/design/](docs/design/)
- การทดสอบ Tomato → [docs/testing/](docs/testing/)
- สถาปัตยกรรมต้นแบบ → [referent/docs/ARCHITECTURE.md](referent/docs/ARCHITECTURE.md)
- คู่มือสำหรับผู้ร่วมพัฒนา/agent → [CLAUDE.md](CLAUDE.md)
