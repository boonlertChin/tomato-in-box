// ช่วงเวลา (slot) หนึ่งคอลัมน์ — เป็นที่วางการ์ดงาน, แก้เวลาได้, และเริ่มโฟกัสจากการ์ด
import TagBadge from "../../components/TagBadge.jsx";
import { EditIcon, TomatoIcon } from "../../components/icons.jsx";
import { slotLabel } from "../../lib/format.js";

const numInput = {
  width: 48,
  background: "#0d1a22",
  border: "1px solid rgba(94,234,212,.35)",
  borderRadius: 7,
  color: "#e8f0f2",
  font: "600 14px 'IBM Plex Mono',monospace",
  padding: "5px 4px",
  textAlign: "center",
};

const squareBtn = {
  flex: "none",
  border: "none",
  width: 28,
  height: 28,
  borderRadius: 7,
  cursor: "pointer",
  fontSize: 15,
  lineHeight: 1,
};

export default function TimeSlot({ slot, board, onStartTask }) {
  const hot = board.dragOverId === slot.id;
  const editing = board.editingId === slot.id;

  return (
    <div
      onDragOver={(e) => board.overTarget(slot.id, e)}
      onDragLeave={() => board.leaveTarget(slot.id)}
      onDrop={(e) => board.drop(slot.id, e)}
      style={{
        minHeight: 248,
        border: `1.5px dashed ${hot ? "#2dd4bf" : "rgba(255,255,255,.16)"}`,
        background: hot ? "rgba(45,212,191,.06)" : "rgba(255,255,255,.02)",
        borderRadius: 18,
        padding: "18px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        transition: "border-color .15s, background .15s",
      }}
    >
      {/* header: ป้ายเวลา + ปุ่มแก้ หรือช่องแก้เวลา */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          padding: "2px 4px 6px",
          minHeight: 30,
        }}
      >
        {editing ? (
          <div style={{ display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
            <input
              type="number"
              min="0"
              max="23"
              value={board.editStart}
              onChange={board.onEditStart}
              style={numInput}
            />
            <span style={{ color: "#6b7d85" }}>–</span>
            <input
              type="number"
              min="1"
              max="24"
              value={board.editEnd}
              onChange={board.onEditEnd}
              style={numInput}
            />
            <button
              onClick={board.saveEdit}
              title="บันทึก"
              style={{ ...squareBtn, marginLeft: "auto", background: "#2dd4bf", color: "#04231f" }}
            >
              ✓
            </button>
            <button
              onClick={board.cancelEdit}
              title="ยกเลิก"
              style={{ ...squareBtn, background: "rgba(255,255,255,.06)", color: "#9fb0b7" }}
            >
              ×
            </button>
          </div>
        ) : (
          <>
            <div style={{ font: "600 15px 'IBM Plex Mono',monospace", color: "#c2d2d8" }}>
              {slotLabel(slot)}
            </div>
            <button
              onClick={() => board.startEdit(slot)}
              title="แก้เวลา"
              style={{
                flex: "none",
                border: "none",
                background: "rgba(255,255,255,.06)",
                color: "#9fb0b7",
                width: 26,
                height: 26,
                borderRadius: 7,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
              }}
            >
              <EditIcon />
            </button>
          </>
        )}
      </div>

      {/* การ์ดงานใน slot */}
      {slot.tasks.map((task) => (
        <div
          key={task.id}
          style={{
            background: "#16242e",
            border: "1px solid rgba(94,234,212,.22)",
            borderRadius: 14,
            padding: "13px 13px 12px",
            display: "flex",
            flexDirection: "column",
            gap: 11,
            boxShadow: "0 2px 10px rgba(0,0,0,.3)",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
            <div
              draggable
              onDragStart={(e) => board.setDrag(task.id, e)}
              onDragEnd={board.clearDrag}
              style={{
                font: "500 14px/1.4 'IBM Plex Sans Thai',sans-serif",
                color: "#eef4f5",
                cursor: "grab",
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              {task.auto && <TomatoIcon />}
              <span>{task.title}</span>
            </div>
            <button
              onClick={() => board.removeTask(task.id)}
              style={{
                flex: "none",
                border: "none",
                background: "rgba(255,255,255,.06)",
                color: "#8a9aa1",
                width: 24,
                height: 24,
                borderRadius: 7,
                fontSize: 15,
                lineHeight: 1,
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <TagBadge tag={task.tag} />
            <button
              onClick={() => onStartTask(task)}
              style={{
                flex: 1,
                height: 36,
                border: "none",
                borderRadius: 9,
                background: "#2dd4bf",
                color: "#04231f",
                font: "600 13px 'IBM Plex Sans Thai',sans-serif",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 11 }}>▶</span>เริ่มโฟกัส
            </button>
          </div>
        </div>
      ))}

      {slot.tasks.length === 0 && (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "#46565e",
            font: "400 13px 'IBM Plex Sans Thai',sans-serif",
            lineHeight: 1.5,
          }}
        >
          ลากการ์ดงาน
          <br />
          มาวางที่นี่
        </div>
      )}
    </div>
  );
}
