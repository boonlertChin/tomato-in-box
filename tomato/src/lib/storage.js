// อ่าน/เขียนข้อมูลผู้ใช้ลง localStorage เพื่อให้คงอยู่แม้ปิดแอป/ออฟไลน์
import { STORAGE_KEY } from "./constants.js";

export function loadStored(key = STORAGE_KEY) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveStored(data, key = STORAGE_KEY) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    /* ignore quota / private-mode errors */
  }
}
