// โหมดการปฏิบัติ พร้อมเวลาตั้งต้น (นาที) และสีปุ่ม
export const MODES = [
  { id: "vithisa", label: "วิทิสาสมาธิ", defaultMinutes: 5, color: "#2196F3" },
  { id: "walking", label: "เดินจงกรม", defaultMinutes: 30, color: "#2196F3" },
  { id: "sitting", label: "นั่งสมาธิ", defaultMinutes: 30, color: "#2196F3" },
  { id: "timer", label: "จับเวลา", defaultMinutes: 15, color: "#2196F3" },
];

export const STORAGE_KEY = "samathi-clock";
