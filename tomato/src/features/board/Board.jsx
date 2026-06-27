// กระดาน Time Slotting — หัวข้อ + แผง TO-DO + กริดช่วงเวลา + ปุ่มเพิ่มช่วงเวลา
import TodoPanel from "./TodoPanel.jsx";
import TimeSlot from "./TimeSlot.jsx";

export default function Board({ board, onStartTask }) {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "40px 40px 48px",
        fontFamily: "'IBM Plex Sans Thai',sans-serif",
        color: "#e8f0f2",
      }}
    >
      {/* หัวข้อ */}
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
        <div
          style={{
            width: 6,
            borderRadius: 4,
            background: "#2dd4bf",
            boxShadow: "0 0 16px rgba(45,212,191,.7)",
            height: 20,
          }}
        />
        <h1
          style={{
            margin: 0,
            font: "700 20px 'IBM Plex Sans Thai',sans-serif",
            color: "#5e95ea",
            letterSpacing: ".01em",
            textShadow: "0 0 24px rgba(45,212,191,.45)",
          }}
        >
          ระบบ Time Slotting ที่ลื่นไหล
        </h1>
      </div>

      {/* board */}
      <div style={{ display: "flex", gap: 18, alignItems: "stretch", flexWrap: "wrap" }}>
        <TodoPanel board={board} />

        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 16,
            alignContent: "start",
          }}
        >
          {board.slots.map((slot) => (
            <TimeSlot key={slot.id} slot={slot} board={board} onStartTask={onStartTask} />
          ))}

          <button
            onClick={board.addSlot}
            style={{
              minHeight: 248,
              border: "1.5px dashed rgba(94,234,212,.4)",
              background: "rgba(45,212,191,.04)",
              borderRadius: 18,
              color: "#5eead4",
              font: "600 15px 'IBM Plex Sans Thai',sans-serif",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 30, lineHeight: 1, fontWeight: 300 }}>+</span>
            เพิ่มช่วงเวลา
          </button>
        </div>
      </div>
    </div>
  );
}
