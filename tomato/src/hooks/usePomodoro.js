// สถานะและ logic ของตัวจับเวลา Pomodoro: นับถอยหลังโฟกัส/พัก, สลับช่วงอัตโนมัติ,
// เตือนหลับทุก 5 นาที และนับสถิติรายวัน (รีเซ็ตเมื่อขึ้นวันใหม่)
import { useCallback, useEffect, useRef, useState } from "react";
import { WORK_SEC, BREAK_SEC, SLEEP_INTERVAL_SEC, STATS_KEY } from "../lib/constants.js";
import { loadStored, saveStored } from "../lib/storage.js";
import { todayKey } from "../lib/slots.js";
import { ensureAudio, beep, chime } from "../lib/audio.js";

function durFor(phase) {
  return phase === "work" ? WORK_SEC : BREAK_SEC;
}

// โหลดสถิติของวันนี้ (รีเซ็ตเป็น 0 ถ้าเป็นวันใหม่)
function initialFocusDone() {
  const stored = loadStored(STATS_KEY);
  if (stored && stored.date === todayKey()) return stored.focusDone || 0;
  return 0;
}

const INITIAL = {
  view: "board", // 'board' | 'timer'
  active: null, // งานที่กำลังโฟกัส
  phase: "work", // 'work' | 'break'
  left: WORK_SEC,
  running: false,
  cycle: 0,
  statsOpen: false,
  sleepAlert: false,
};

export function usePomodoro() {
  const [state, setState] = useState(() => ({
    ...INITIAL,
    focusDone: initialFocusDone(),
  }));

  // ref ให้ interval อ่านค่าล่าสุดได้โดยไม่ต้องผูกกับ closure เดิม
  const ref = useRef(state);
  ref.current = state;
  const sleepCounter = useRef(0);

  // เก็บสถิติรายวันลง localStorage
  useEffect(() => {
    saveStored({ date: todayKey(), focusDone: state.focusDone }, STATS_KEY);
  }, [state.focusDone]);

  // interval เดียวสำหรับทั้งนับถอยหลังและเตือนหลับ — เดิน 1 วินาที/ครั้ง
  useEffect(() => {
    const iv = setInterval(() => {
      const s = ref.current;

      // เตือนหลับ: นับสะสมเรื่อยๆ แล้วส่งเสียงทุก 5 นาที
      if (s.sleepAlert) {
        sleepCounter.current += 1;
        if (sleepCounter.current >= SLEEP_INTERVAL_SEC) {
          sleepCounter.current = 0;
          chime();
        }
      } else {
        sleepCounter.current = 0;
      }

      if (s.view !== "timer" || !s.running) return;

      const left = s.left - 1;
      if (left > 0) {
        setState((p) => ({ ...p, left }));
        return;
      }
      // ครบเวลา — ส่งเสียงแล้วสลับช่วง
      beep();
      if (s.phase === "work") {
        setState((p) => ({
          ...p,
          phase: "break",
          left: BREAK_SEC,
          cycle: p.cycle + 1,
          focusDone: p.focusDone + 1,
          running: true,
        }));
      } else {
        setState((p) => ({ ...p, phase: "work", left: WORK_SEC, running: true }));
      }
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  // ---- ควบคุมตัวจับเวลา ----
  const start = useCallback((task) => {
    ensureAudio();
    const isBreak = task.tag === "BREAK";
    setState((p) => ({
      ...p,
      view: "timer",
      active: task,
      phase: isBreak ? "break" : "work",
      left: isBreak ? BREAK_SEC : WORK_SEC,
      running: true,
    }));
  }, []);

  const back = useCallback(() => {
    setState((p) => ({ ...p, view: "board", running: false, statsOpen: false }));
  }, []);

  const toggle = useCallback(() => {
    ensureAudio();
    setState((p) => ({ ...p, running: !p.running }));
  }, []);

  const reset = useCallback(() => {
    setState((p) => ({ ...p, left: durFor(p.phase), running: false }));
  }, []);

  const toggleStats = useCallback(() => {
    setState((p) => ({ ...p, statsOpen: !p.statsOpen }));
  }, []);

  const toggleSleep = useCallback(() => {
    ensureAudio();
    sleepCounter.current = 0;
    // ส่งเสียงยืนยันทันทีตอนเปิด — ปลดล็อกเสียงจาก user gesture และบอกว่าระบบทำงาน
    // (หลังจากนี้จะเตือนซ้ำทุก 5 นาที)
    if (!ref.current.sleepAlert) chime();
    setState((p) => ({ ...p, sleepAlert: !p.sleepAlert }));
  }, []);

  const testSound = useCallback(() => {
    ensureAudio();
    beep();
  }, []);

  return { ...state, start, back, toggle, reset, toggleStats, toggleSleep, testSound };
}
