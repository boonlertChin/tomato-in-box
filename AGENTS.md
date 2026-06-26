# AGENTS.md

ไฟล์นี้เป็นจุดเข้าสำหรับ AI coding agent ทุกตัว (Claude Code, Cursor, Copilot, Codex ฯลฯ)

> **เนื้อหาคู่มือฉบับเต็มอยู่ที่ [CLAUDE.md](CLAUDE.md)** — โปรดอ่านไฟล์นั้นก่อนเริ่มงาน
> เพื่อไม่ให้ข้อมูลซ้ำซ้อนและขัดกันเอง เราเก็บแหล่งข้อมูลหลักไว้ที่เดียว

## สรุปสั้น

- โปรเจกต์: **Samathi Clock** — PWA นาฬิกา/จับเวลาสมาธิ (React + Vite, offline-first)
- คำสั่ง: `npm run dev` / `npm run build` / `npm run preview`
- ทดสอบ PWA/offline ด้วย `npm run preview` เท่านั้น
- source อยู่ใน `src/` (`App.jsx`, `components/`, `lib/`) — อย่าแก้ `dist/`

## ก่อนเริ่มงาน (สำคัญสำหรับ multi-agent)

1. อ่าน [CLAUDE.md](CLAUDE.md) — convention, ข้อห้าม, โครงสร้าง
2. ดู [docs/TASKS.md](docs/TASKS.md) — เลือกงานว่าง, เช็คไฟล์ที่งานอื่นกำลังแตะ, ทำบน branch แยก
3. รายละเอียดสถาปัตยกรรม: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
