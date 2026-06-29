# Tomato (tomato-in-box)

Monorepo ของโปรเจกต์ **Tomato** — แอปตัวจริงที่กำลังพัฒนา โดยมี **Samathi Clock** เป็นต้นแบบอ้างอิง

## โครงสร้าง

```
.
├── tomato/                 # ⭐ แอปตัวจริง "Tomato" — Time Slotting + Pomodoro (PWA, รันได้แล้ว)
│   ├── src/                #    App.jsx, components/, features/{board,timer}/, hooks/, lib/
│   ├── public/             #    ไอคอน PWA
│   ├── vite.config.js
│   ├── package.json
│   └── README.md           #    รายละเอียดแอป + ฟีเจอร์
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

แต่ละแอปมี `package.json` ของตัวเอง — รัน `npm` คำสั่งในโฟลเดอร์ของแอปนั้น
(เลือก `tomato` สำหรับแอปจริง หรือ `referent` สำหรับต้นแบบ)

```bash
cd tomato          # หรือ cd referent
npm install        # ติดตั้ง dependencies (ครั้งแรกครั้งเดียว)
npm run dev        # dev server -> http://localhost:5173
npm run build      # build production -> dist/
npm run preview    # เสิร์ฟ build จาก dist/ เพื่อทดสอบ PWA/service worker/offline
```

| คำสั่ง | ใช้ทำอะไร |
| --- | --- |
| `npm run dev` | dev server พร้อม hot-reload สำหรับพัฒนา (service worker ยังไม่ทำงานเต็มที่) |
| `npm run build` | สร้าง production build ลงโฟลเดอร์ `dist/` |
| `npm run preview` | เสิร์ฟไฟล์จาก `dist/` — **ใช้ตัวนี้ทดสอบ PWA/offline** เพราะ service worker ทำงานเต็มที่เฉพาะบน production build |

> ⚠️ ต้อง `npm run build` ก่อน แล้วค่อย `npm run preview` — preview จะเสิร์ฟจาก `dist/` ที่ build ไว้
> 💡 `tomato` กับ `referent` ใช้พอร์ต `5173` เหมือนกัน — รันทีละตัว หรือเปลี่ยนพอร์ตด้วย `npm run dev -- --port 5174`

## เอกสาร

- รายละเอียดแอป Tomato (ฟีเจอร์ + โครงสร้าง) → [tomato/README.md](tomato/README.md)
- การออกแบบ Tomato → [docs/design/](docs/design/)
- การทดสอบ Tomato → [docs/testing/](docs/testing/)
- สถาปัตยกรรมต้นแบบ → [referent/docs/ARCHITECTURE.md](referent/docs/ARCHITECTURE.md)
- คู่มือสำหรับผู้ร่วมพัฒนา/agent → [CLAUDE.md](CLAUDE.md)
