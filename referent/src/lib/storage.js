// อ่าน/เขียนข้อมูลผู้ใช้ลง localStorage เพื่อให้คงอยู่แม้ปิดแอป/ออฟไลน์
import { STORAGE_KEY } from "./constants.js";

export function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveStored(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* ignore quota / private-mode errors */
  }
}
