# AGENTS.md

ไฟล์นี้เป็นจุดเข้าสำหรับ AI coding agent ทุกตัว (Claude Code, Cursor, Copilot, Codex ฯลฯ)

> **เนื้อหาคู่มือฉบับเต็มอยู่ที่ [CLAUDE.md](CLAUDE.md)** — โปรดอ่านไฟล์นั้นก่อนเริ่มงาน

## สรุปสั้น

Monorepo ของโปรเจกต์ **Tomato**:

- `tomato/` — แอปตัวจริง (กำลังวางโครง) → [tomato/README.md](tomato/README.md)
- `referent/` — ต้นแบบ Samathi Clock (PWA React+Vite, รันได้จริง) — **อย่าแก้เว้นแต่ได้รับมอบหมาย**
- `docs/design/` — เอกสารการออกแบบ · `docs/testing/` — เอกสารการทดสอบ

## ก่อนเริ่มงาน

1. อ่าน [CLAUDE.md](CLAUDE.md) — convention, ข้อห้าม, โครงสร้าง
2. งานอยู่โฟลเดอร์ไหน: ออกแบบ→`docs/design/`, ทดสอบ→`docs/testing/`, โค้ด→`tomato/`
3. ทำบน git branch แยก, อย่าแตะ `referent/` โดยไม่จำเป็น
