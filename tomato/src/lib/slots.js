// ฟังก์ชันช่วยจัดการช่วงเวลา (slots) — ไม่มีส่วน UI

// จำกัดค่าชั่วโมงให้อยู่ในช่วง [lo, hi]
export function clampHour(value, lo, hi) {
  let v = parseInt(value, 10);
  if (isNaN(v)) v = lo;
  return Math.max(lo, Math.min(hi, v));
}

// ตัวอักษรประจำ slot: 0->A, 1->B, ... เกิน 26 ใช้ตัวเลขแทน
export function slotLetter(index) {
  return index < 26 ? String.fromCharCode(65 + index) : String(index + 1);
}

// สร้าง slot ใหม่ต่อท้าย โดยเริ่มจากเวลาสิ้นสุดของ slot ล่าสุด (ข้ามพักเที่ยง 12:00)
export function nextSlot(slots, seq) {
  const last = slots[slots.length - 1];
  let start = last ? last.endH : 9;
  if (start === 12) start = 13; // ข้ามพักเที่ยง
  return {
    id: "s" + Date.now(),
    startH: start,
    endH: start + 1,
    letter: slotLetter(seq),
    tasks: [],
  };
}

// เรียง slots ตามเวลาเริ่ม แล้วเวลาสิ้นสุด
export function sortSlots(slots) {
  return [...slots].sort((a, b) => a.startH - b.startH || a.endH - b.endH);
}

// คีย์วันที่วันนี้ (YYYY-MM-DD) สำหรับรีเซ็ตสถิติรายวัน
export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}
