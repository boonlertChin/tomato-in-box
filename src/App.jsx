import { useState, useEffect, useRef, useCallback } from "react";
import AnalogClock from "./components/AnalogClock.jsx";
import { MODES } from "./lib/constants.js";
import { formatTime } from "./lib/format.js";
import { playBeep, playDone } from "./lib/audio.js";
import { loadStored, saveStored } from "./lib/storage.js";

export default function SamathiClock() {
  const stored = typeof window !== "undefined" ? loadStored() : null;

  const [now, setNow] = useState(new Date());
  const [timers, setTimers] = useState(() =>
    MODES.map((m) => {
      const savedMinutes = stored?.minutes?.[m.id];
      const minutes = typeof savedMinutes === "number" && savedMinutes > 0 ? savedMinutes : m.defaultMinutes;
      return { minutes, running: false, remaining: minutes * 60, done: false };
    })
  );
  const [stats, setStats] = useState(() => (Array.isArray(stored?.stats) ? stored.stats : []));
  const [showStats, setShowStats] = useState(false);
  const [sleepAlert, setSleepAlert] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [editVal, setEditVal] = useState("");
  const audioCtxRef = useRef(null);
  const intervalRefs = useRef([null, null, null, null]);
  const startTimesRef = useRef([null, null, null, null]);

  const getAudioCtx = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtxRef.current;
  };

  // Clock tick
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Persist stats + per-mode minutes to localStorage (offline-friendly)
  useEffect(() => {
    const minutes = {};
    MODES.forEach((m, i) => { minutes[m.id] = timers[i].minutes; });
    saveStored({ stats, minutes });
  }, [stats, timers]);

  // Timer logic
  const startTimer = useCallback((idx) => {
    if (timers[idx].running) return;
    const ctx = getAudioCtx();
    startTimesRef.current[idx] = Date.now();
    const id = setInterval(() => {
      setTimers((prev) => {
        const next = [...prev];
        const t = { ...next[idx] };
        if (t.remaining <= 1) {
          t.remaining = 0;
          t.running = false;
          t.done = true;
          clearInterval(intervalRefs.current[idx]);
          intervalRefs.current[idx] = null;
          playDone(ctx);
          const elapsed = Math.floor((Date.now() - startTimesRef.current[idx]) / 1000);
          setStats((s) => [...s, {
            mode: MODES[idx].label,
            target: next[idx].minutes,
            elapsed,
            date: new Date().toLocaleString("th-TH"),
          }]);
        } else {
          t.remaining -= 1;
        }
        next[idx] = t;
        return next;
      });
    }, 1000);
    intervalRefs.current[idx] = id;
    setTimers((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], running: true, done: false };
      return next;
    });
  }, [timers]);

  const stopTimer = useCallback((idx) => {
    clearInterval(intervalRefs.current[idx]);
    intervalRefs.current[idx] = null;
    setTimers((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], running: false };
      return next;
    });
  }, []);

  const resetTimer = useCallback((idx) => {
    clearInterval(intervalRefs.current[idx]);
    intervalRefs.current[idx] = null;
    setTimers((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], running: false, done: false, remaining: next[idx].minutes * 60 };
      return next;
    });
  }, []);

  const handleMinuteEdit = (idx) => {
    setEditIdx(idx);
    setEditVal(String(timers[idx].minutes));
  };

  const confirmMinuteEdit = () => {
    const m = parseInt(editVal);
    if (!isNaN(m) && m > 0 && m <= 600) {
      setTimers((prev) => {
        const next = [...prev];
        next[editIdx] = { ...next[editIdx], minutes: m, remaining: m * 60, running: false, done: false };
        return next;
      });
    }
    setEditIdx(null);
  };

  const testSound = () => {
    const ctx = getAudioCtx();
    playBeep(ctx, 880, 0.6, 0.5);
  };

  const toggleSleepAlert = () => {
    setSleepAlert((v) => !v);
  };

  const dateStr = now.toLocaleDateString("th-TH", { year: "numeric", month: "2-digit", day: "2-digit" });
  const timeStr = now.toLocaleTimeString("th-TH", { hour12: false });

  return (
    <div style={{
      background: "#1a1a1a",
      minHeight: "100vh",
      color: "#fff",
      fontFamily: "Sarabun, Arial, sans-serif",
      display: "flex",
      flexDirection: "column",
      maxWidth: 480,
      margin: "0 auto",
    }}>
      {/* Header */}
      <div style={{
        background: "#263238",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
      }}>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Samathi Clock</span>
        <span style={{ fontSize: 22, cursor: "pointer" }}>☰</span>
      </div>

      {/* Date/Time */}
      <div style={{ padding: "6px 16px 0", color: "#ef5350", fontSize: 13 }}>
        <div>revision</div>
        <div>{dateStr} {timeStr}</div>
      </div>

      {/* Clock */}
      <div style={{ display: "flex", justifyContent: "center", padding: "12px 16px 8px" }}>
        <AnalogClock date={now} />
      </div>

      {/* Timer Rows */}
      <div style={{ padding: "0 8px", flex: 1 }}>
        {MODES.map((mode, idx) => {
          const t = timers[idx];
          const pct = t.remaining / (t.minutes * 60);
          return (
            <div key={mode.id} style={{
              display: "grid",
              gridTemplateColumns: "2fr 1.5fr 1fr",
              gap: 6,
              marginBottom: 8,
            }}>
              {/* Mode label */}
              <button
                onClick={() => !t.running && handleMinuteEdit(idx)}
                style={{
                  background: mode.color,
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  padding: "14px 8px",
                  fontSize: 15,
                  fontFamily: "inherit",
                  fontWeight: 600,
                  cursor: "pointer",
                  textAlign: "center",
                  boxShadow: t.done ? "0 0 0 3px #4caf50" : "none",
                  position: "relative",
                  overflow: "hidden",
                }}>
                {/* progress bar inside button */}
                {t.running && (
                  <div style={{
                    position: "absolute", bottom: 0, left: 0,
                    height: 4, background: "rgba(255,255,255,0.5)",
                    width: `${(1 - pct) * 100}%`,
                    transition: "width 1s linear",
                  }} />
                )}
                {mode.label}
              </button>

              {/* Time display / edit */}
              {editIdx === idx ? (
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <input
                    autoFocus
                    type="number"
                    value={editVal}
                    onChange={(e) => setEditVal(e.target.value)}
                    onBlur={confirmMinuteEdit}
                    onKeyDown={(e) => e.key === "Enter" && confirmMinuteEdit()}
                    style={{
                      width: "100%", background: "#333", color: "#fff",
                      border: "1px solid #2196F3", borderRadius: 6,
                      padding: "10px 8px", fontSize: 15, textAlign: "center",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              ) : (
                <button
                  onClick={() => !t.running && handleMinuteEdit(idx)}
                  style={{
                    background: "#1565C0",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "14px 8px",
                    fontSize: 15,
                    fontFamily: "inherit",
                    fontWeight: 600,
                    cursor: t.running ? "default" : "pointer",
                    textAlign: "center",
                  }}>
                  {t.running
                    ? formatTime(t.remaining)
                    : t.done
                      ? "✓ เสร็จ"
                      : `${t.minutes}นาที`}
                </button>
              )}

              {/* Start/Stop/Reset */}
              <button
                onClick={() => {
                  if (t.done) resetTimer(idx);
                  else if (t.running) stopTimer(idx);
                  else startTimer(idx);
                }}
                style={{
                  background: t.done ? "#4caf50" : t.running ? "#f44336" : "#FFC107",
                  color: t.running ? "#fff" : "#000",
                  border: "none",
                  borderRadius: 6,
                  padding: "14px 8px",
                  fontSize: 15,
                  fontFamily: "inherit",
                  fontWeight: 700,
                  cursor: "pointer",
                }}>
                {t.done ? "รีเซต" : t.running ? "หยุด" : "เริ่ม"}
              </button>
            </div>
          );
        })}

        {/* Bottom buttons */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 6,
          marginTop: 4,
          marginBottom: 16,
        }}>
          <button onClick={testSound} style={{
            background: "#e0e0e0", color: "#000", border: "none", borderRadius: 6,
            padding: "14px 8px", fontSize: 14, fontFamily: "inherit", fontWeight: 600,
            cursor: "pointer",
          }}>ทดสอบเสียง</button>
          <button onClick={toggleSleepAlert} style={{
            background: sleepAlert ? "#80cbc4" : "#b2ebf2",
            color: "#000", border: "none", borderRadius: 6,
            padding: "14px 8px", fontSize: 14, fontFamily: "inherit", fontWeight: 600,
            cursor: "pointer",
          }}>
            {sleepAlert ? "✓ เตือนหลับ" : "เตือนหลับ"}
          </button>
          <button onClick={() => setShowStats((v) => !v)} style={{
            background: "#757575", color: "#fff", border: "none", borderRadius: 6,
            padding: "14px 8px", fontSize: 14, fontFamily: "inherit", fontWeight: 600,
            cursor: "pointer",
          }}>สถิติ</button>
        </div>

        {/* Stats panel */}
        {showStats && (
          <div style={{
            background: "#263238",
            borderRadius: 10,
            padding: 16,
            marginBottom: 16,
          }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>📊 สถิติการปฏิบัติ</div>
            {stats.length === 0 ? (
              <div style={{ color: "#aaa", fontSize: 14 }}>ยังไม่มีข้อมูล</div>
            ) : (
              <div>
                {stats.slice().reverse().map((s, i) => (
                  <div key={i} style={{
                    background: "#37474f",
                    borderRadius: 8,
                    padding: "10px 12px",
                    marginBottom: 8,
                    fontSize: 13,
                  }}>
                    <div style={{ fontWeight: 600, color: "#2196F3" }}>{s.mode}</div>
                    <div style={{ color: "#ccc" }}>
                      เป้าหมาย: {s.target} นาที | ใช้เวลา: {formatTime(s.elapsed)}
                    </div>
                    <div style={{ color: "#888", fontSize: 12 }}>{s.date}</div>
                  </div>
                ))}
                <button onClick={() => setStats([])} style={{
                  background: "#ef5350", color: "#fff", border: "none",
                  borderRadius: 6, padding: "8px 16px", cursor: "pointer",
                  fontFamily: "inherit", fontSize: 13, marginTop: 4,
                }}>ล้างสถิติ</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
