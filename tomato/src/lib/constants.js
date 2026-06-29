// ค่าคงที่ของแอป Tomato — ระยะเวลา Pomodoro, ข้อมูลตั้งต้น, สีของแท็ก

export const STORAGE_KEY = "tomato-board";
export const STATS_KEY = "tomato-stats";

// ระยะเวลาแต่ละช่วง (วินาที)
export const WORK_SEC = 25 * 60; // โฟกัส 25 นาที
export const BREAK_SEC = 5 * 60; // พักสั้น 5 นาที
export const SLEEP_INTERVAL_SEC = 5 * 60; // เตือนหลับทุก 5 นาที

// แท็กของงาน + สีประจำแท็ก
export const TAG_COLORS = {
  DEEP: { bg: "rgba(45,212,191,.16)", fg: "#2dd4bf" },
  ADMIN: { bg: "rgba(56,189,248,.16)", fg: "#5cc8f5" },
  BREAK: { bg: "rgba(251,90,106,.18)", fg: "#fb6f7c" },
};

export function tagColors(tag) {
  return TAG_COLORS[tag] || TAG_COLORS.BREAK;
}

// ตัวเลือกแท็กตอนสร้างงานใหม่ (พร้อมคำอธิบายภาษาไทย)
export const TAG_OPTIONS = [
  { tag: "DEEP", label: "งานลึก" },
  { tag: "ADMIN", label: "งานจิปาถะ" },
  { tag: "BREAK", label: "พัก" },
];

// รายการ TO-DO ตั้งต้น (ใช้เมื่อยังไม่มีข้อมูลใน localStorage)
export const DEFAULT_TODOS = [
  { id: "t1", title: "Coding: โค้ด Core Logic", tag: "DEEP" },
  { id: "t2", title: "Email: เคลียร์ Inbox ค้าง", tag: "ADMIN" },
  { id: "t3", title: "Sync: ยืนคุยงานทีมพัฒนา", tag: "ADMIN" },
  { id: "t4", title: "Break: พักยืดเส้นยืดสาย", tag: "BREAK" },
];

// ช่วงเวลาตั้งต้น
export const DEFAULT_SLOTS = [
  { id: "s1", startH: 9, endH: 10, letter: "A", tasks: [] },
  { id: "s2", startH: 10, endH: 11, letter: "B", tasks: [] },
  { id: "s3", startH: 11, endH: 12, letter: "C", tasks: [] },
  { id: "s4", startH: 13, endH: 14, letter: "D", tasks: [] },
];
