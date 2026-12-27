// ตัวจับเวลา Pomodoro แบบเต็มจอ (overlay) — วงแหวนนับถอยหลัง, ปุ่มควบคุม,
// เตือนหลับ และแผงสถิติของวันนี้
import { WORK_SEC, BREAK_SEC } from "../../lib/constants.js";
import { formatTime } from "../../lib/format.js";

const DOT_OFF = "rgba(255,255,255,0.14)";

const ctrlBtn = {
  flex: 1,
  height: 46,
  border: "1px solid rgba(255,255,255,.18)",
  borderRadius: 23,
  background: "transparent",
  color: "#c7c7c7",
  font: "500 14px 'IBM Plex Sans Thai',sans-serif",
  cursor: "pointer",
};

function StatsPanel({ pomodoro }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        background: "#0d0d0d",
        borderTop: "1px solid #222",
        borderRadius: "26px 26px 42px 42px",
        padding: "22px 24px 32px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            font: "500 15px 'IBM Plex Sans Thai',sans-serif",
            color: "#eee",
            letterSpacing: ".1em",
            textTransform: "uppercase",
          }}
        >
          Today
        </div>
        <button
          onClick={pomodoro.toggleStats}
          style={{
            border: "none",
            background: "#1c1c1c",
            color: "#aaa",
            width: 32,
            height: 32,
            borderRadius: 8,
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          ×
        </button>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        {[
          { value: pomodoro.focusDone, label: "sessions" },
          { value: pomodoro.focusDone * 25, label: "minutes" },
        ].map((stat) => (
          <div key={stat.label} style={{ flex: 1, background: "#141414", borderRadius: 14, padding: 16 }}>
            <div style={{ font: "300 32px 'IBM Plex Mono',monospace", color: "#fafafa" }}>{stat.value}</div>
            <div
              style={{
                font: "400 11px 'IBM Plex Sans Thai',sans-serif",
                color: "#777",
                marginTop: 4,
                letterSpacing: ".06em",
                textTransform: "uppercase",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PomodoroTimer({ pomodoro }) {
  const { phase, left, running, cycle, active, sleepAlert, statsOpen } = pomodoro;

  const total = phase === "work" ? WORK_SEC : BREAK_SEC;
  const pct = left / total;
  const off = 1000 * (1 - pct);
  const stroke = phase === "work" ? "#f5f5f5" : "#8fe6bd";
  const n = cycle % 4 === 0 && cycle > 0 ? 4 : cycle % 4;
  const dots = [0, 1, 2, 3].map((d) => (d < n ? "#fafafa" : DOT_OFF));
  // พื้นหลังตอนพัก ใช้โทนเขียวเข้มที่ผ่อนคลาย, ตอนทำงานใช้สีดำเดิม
  const panelBg = phase === "work" ? "#000" : "#06140d";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        background: "rgba(4,9,14,.72)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 390,
          maxWidth: "100vw",
          height: 760,
          maxHeight: "100vh",
          background: panelBg,
          transition: "background .4s ease",
          borderRadius: 42,
          boxShadow: "0 30px 80px rgba(0,0,0,.6)",
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          fontFamily: "'IBM Plex Sans Thai',sans-serif",
          color: "#fff",
        }}
      >
        {/* header */}
        <div
          style={{
            height: 64,
            flex: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
          }}
        >
          <button
            onClick={pomodoro.back}
            style={{
              border: "none",
              background: "rgba(255,255,255,.06)",
              color: "#cfd8da",
              width: 38,
              height: 38,
              borderRadius: 11,
              fontSize: 18,
              cursor: "pointer",
            }}
          >
            ←
          </button>
          <div
            style={{
              font: "500 12px 'IBM Plex Sans Thai',sans-serif",
              color: "#7a7a7a",
              letterSpacing: ".18em",
              textTransform: "uppercase",
            }}
          >
            Pomodoro
          </div>
          <div style={{ width: 38 }} />
        </div>

        {/* ชื่องานที่กำลังโฟกัส */}
        <div style={{ flex: "none", padding: "0 28px 4px", textAlign: "center" }}>
          <div style={{ font: "600 17px/1.35 'IBM Plex Sans Thai',sans-serif", color: "#5eead4" }}>
            {active ? active.title : ""}
          </div>
        </div>

        {/* วงแหวนนับถอยหลัง */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "relative", width: 300, height: 300 }}>
            <svg width="300" height="300" viewBox="0 0 260 260" style={{ display: "block" }}>
              <circle cx="130" cy="130" r="118" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="3" />
              <circle
                cx="130"
                cy="130"
                r="118"
                fill="none"
                stroke={stroke}
                strokeWidth="3"
                strokeLinecap="round"
                pathLength="1000"
                strokeDasharray="1000"
                strokeDashoffset={off}
                transform="rotate(-90 130 130)"
                style={{
                  transition: "stroke-dashoffset 1s linear",
                  filter: "drop-shadow(0 0 6px rgba(255,255,255,.4))",
                }}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  font: "400 12px 'IBM Plex Sans Thai',sans-serif",
                  color: "#7a7a7a",
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                }}
              >
                {phase === "work" ? "ทำงาน · Focus" : "พักสั้น · Break"}
              </div>
              <div style={{ font: "300 70px/1 'IBM Plex Mono',monospace", color: "#fafafa", letterSpacing: ".01em" }}>
                {formatTime(left)}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                {dots.map((color, i) => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ปุ่มควบคุม */}
        <div style={{ flex: "none", padding: "0 24px 38px", display: "flex", flexDirection: "column", gap: 14 }}>
          <button
            onClick={pomodoro.toggle}
            style={{
              height: 56,
              border: "1px solid rgba(255,255,255,.85)",
              borderRadius: 30,
              background: "transparent",
              color: "#fff",
              font: "500 17px 'IBM Plex Sans Thai',sans-serif",
              letterSpacing: ".03em",
              cursor: "pointer",
            }}
          >
            {running ? "พัก · Pause" : "เล่นต่อ · Resume"}
          </button>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={pomodoro.reset} style={ctrlBtn}>
              รีเซ็ต
            </button>
            <button onClick={pomodoro.testSound} style={ctrlBtn}>
              เสียง
            </button>
            <button onClick={pomodoro.toggleStats} style={ctrlBtn}>
              สถิติ
            </button>
          </div>
          <button
            onClick={pomodoro.toggleSleep}
            style={{
              height: 46,
              border: "1px solid rgba(54,197,240,.4)",
              borderRadius: 23,
              background: sleepAlert ? "#36c5f0" : "transparent",
              color: sleepAlert ? "#04222c" : "#86c9dd",
              font: "500 14px 'IBM Plex Sans Thai',sans-serif",
              cursor: "pointer",
            }}
          >
            เตือนหลับ · {sleepAlert ? "เปิด (ทุก 5 นาที)" : "ปิด"}
          </button>
        </div>

        {statsOpen && <StatsPanel pomodoro={pomodoro} />}
      </div>
    </div>
  );
}
