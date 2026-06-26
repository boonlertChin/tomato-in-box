# CLAUDE.md

คู่มือสำหรับ AI agent ที่ทำงานบน repo นี้ อ่านไฟล์นี้ก่อนเริ่มงานทุกครั้ง

## ภาพรวม repo

Monorepo ของโปรเจกต์ **Tomato**:

- **`tomato/`** — ⭐ แอปตัวจริงที่กำลังพัฒนา (ตอนนี้ยังเป็นโครงเปล่า รอ scaffold)
- **`referent/`** — 📌 ต้นแบบอ้างอิง **Samathi Clock** (PWA React+Vite รันได้จริง) ใช้เป็นแบบด้าน UI/interaction/แนวทาง offline — **ปกติไม่ต้องแก้** นอกจากได้รับมอบหมายชัดเจน
- **`docs/`** — เอกสารระดับโปรเจกต์ของ Tomato: `design/` (ออกแบบ) และ `testing/` (ทดสอบ)

## โครงสร้าง

```
tomato/        # แอปจริง (ดู tomato/README.md สำหรับโครงที่วางแผนไว้)
referent/      # ต้นแบบ Samathi Clock
  src/         #   App.jsx, components/AnalogClock.jsx, lib/{constants,format,audio,storage}
  public/      #   ไอคอน PWA
  docs/        #   ARCHITECTURE.md, TASKS.md (ของต้นแบบ)
docs/
  design/      # เอกสารการออกแบบ Tomato
  testing/     # เอกสารการทดสอบ Tomato
```

## คำสั่ง

ทำงานในโฟลเดอร์ย่อยของแต่ละแอป (แต่ละตัวมี package.json ของตัวเอง):

```bash
cd referent      # หรือ cd tomato เมื่อ scaffold แล้ว
npm install
npm run dev      # dev server
npm run build    # build production -> dist/
npm run preview  # ทดสอบ PWA/service worker (ใช้ตัวนี้ทดสอบ offline)
```

> ทดสอบฟีเจอร์ PWA/offline ด้วย `npm run preview` เท่านั้น — service worker ทำงานเต็มที่บน production build

## Convention (ใช้ทั้ง referent และ tomato)

- **โค้ด/identifier เป็นภาษาอังกฤษ, ข้อความ UI/คอมเมนต์เป็นภาษาไทย**
- **Offline-first**: ห้ามเพิ่ม runtime dependency ที่ต้องเรียก network
- **ไม่มี backend**: ข้อมูล user เก็บใน localStorage ผ่าน helper เท่านั้น (อย่าเรียก `localStorage` ตรงๆ ในคอมโพเนนต์)
- **แยก concern**: UI ใน `components/`/`features/`, logic ที่ไม่ใช่ UI ใน `lib/`, สถานะที่ใช้ซ้ำใน `hooks/`
- อย่าแก้ `dist/` หรือ `dev-dist/` (ไฟล์ generate)

## การทำงานพร้อมกันหลาย agent

1. งานออกแบบ → เขียนใน `docs/design/` ; งานทดสอบ → `docs/testing/` ; โค้ดแอป → `tomato/`
2. ทำงานบน git branch แยกต่อ 1 งาน (เช่น `feat/...`, `docs/...`)
3. หนึ่งงานพยายามอยู่ในไฟล์/โมดูล/โฟลเดอร์เดียว เพื่อลด merge conflict
4. **อย่าแตะ `referent/`** เว้นแต่ได้รับมอบหมายชัดเจน — เป็นต้นแบบที่ freeze ไว้

## git

- remote: `git@github.com:boonlertChin/tomato-in-box.git`
- default working branch ปัจจุบัน: `develop`
