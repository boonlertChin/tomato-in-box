// แปลงเวลาเป็นข้อความสำหรับแสดงผล

// วินาที -> "mm:ss"
export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ชั่วโมง (0-24) -> "HH:00" (วนรอบ 24 ชม.)
export function formatHour(h) {
  return String(((h % 24) + 24) % 24).padStart(2, "0") + ":00";
}

// ป้ายชื่อช่วงเวลาแบบเต็ม เช่น "09:00 – 10:00 (Slot A)"
export function slotLabel(slot) {
  return `${formatHour(slot.startH)} – ${formatHour(slot.endH)} (Slot ${slot.letter})`;
}
