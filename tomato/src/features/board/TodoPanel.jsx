// แผง TO-DO ด้านซ้าย — การ์ดงานที่ลากไปวางใน slot ได้ หรือกดปุ่มเพื่อเลือก slot
import { useState } from "react";
import TagBadge from "../../components/TagBadge.jsx";
import { AssignIcon } from "../../components/icons.jsx";
import { slotLabel } from "../../lib/format.js";
import NewTodoModal from "./NewTodoModal.jsx";

export default function TodoPanel({ board }) {
  const { todos, slots, assignId, TODO_TARGET } = board;
  const options = slots.map((sl) => ({ id: sl.id, label: slotLabel(sl) }));
  const [adding, setAdding] = useState(false);

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => board.drop(TODO_TARGET, e)}
      style={{
        width: 262,
        flex: "none",
        background: "rgba(255,255,255,.035)",
        border: "1px solid rgba(255,255,255,.09)",
        borderRadius: 18,
        padding: "20px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "0 4px" }}>
        <div style={{ font: "600 15px 'IBM Plex Sans Thai',sans-serif", color: "#aebfc6" }}>
          รายการ TO-DO <span style={{ color: "#6b7d85", fontWeight: 400 }}>(ลากไปวาง)</span>
        </div>
        <button
          onClick={() => setAdding(true)}
          title="เพิ่มงานใหม่"
          style={{
            flex: "none",
            border: "1px solid rgba(94,234,212,.4)",
            background: "rgba(45,212,191,.08)",
            color: "#5eead4",
            width: 30,
            height: 30,
            borderRadius: 9,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            font: "300 22px/1 'IBM Plex Sans Thai',sans-serif",
            padding: 0,
          }}
        >
          +
        </button>
      </div>

      {todos.map((item) => (
        <div
          key={item.id}
          draggable
          onDragStart={(e) => board.setDrag(item.id, e)}
          onDragEnd={board.clearDrag}
          style={{
            background: "#16242e",
            border: "1px solid rgba(255,255,255,.06)",
            borderRadius: 14,
            padding: "14px 14px",
            cursor: "grab",
            display: "flex",
            flexDirection: "column",
            gap: 11,
            boxShadow: "0 2px 10px rgba(0,0,0,.25)",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
            <div style={{ font: "500 15px/1.4 'IBM Plex Sans Thai',sans-serif", color: "#eef4f5", flex: 1 }}>
              <span style={{ color: "#5eead4", marginRight: 6 }}>✦</span>
              {item.title}
            </div>
            <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 7 }}>
              <TagBadge tag={item.tag} />
              <button
                onClick={() => board.toggleAssign(item.id)}
                title="ส่งเข้า Slot"
                style={{
                  flex: "none",
                  border: "1px solid rgba(94,234,212,.4)",
                  background: "rgba(45,212,191,.08)",
                  color: "#5eead4",
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                }}
              >
                <AssignIcon />
              </button>
              <button
                onClick={() => board.deleteTodo(item.id)}
                title="ลบงานนี้ (ไม่ทำแล้ว)"
                style={{
                  flex: "none",
                  border: "1px solid rgba(251,90,106,.35)",
                  background: "rgba(251,90,106,.08)",
                  color: "#fb6f7c",
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  font: "400 18px/1 'IBM Plex Sans Thai',sans-serif",
                  padding: 0,
                }}
              >
                ×
              </button>
            </div>
          </div>

          {assignId === item.id && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                paddingTop: 10,
                borderTop: "1px solid rgba(255,255,255,.07)",
              }}
            >
              <div style={{ font: "600 11px 'IBM Plex Sans Thai',sans-serif", color: "#8aa0a8", letterSpacing: ".04em" }}>
                เลือกช่วงเวลาที่จะส่งไป
              </div>
              {options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => board.assignTo(item.id, opt.id)}
                  style={{
                    textAlign: "left",
                    border: "1px solid rgba(255,255,255,.08)",
                    background: "#101c24",
                    color: "#dce8ec",
                    borderRadius: 9,
                    padding: "9px 11px",
                    font: "600 12px 'IBM Plex Mono',monospace",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  {opt.label}
                  <span style={{ color: "#5eead4", fontSize: 13 }}>→</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}

      {adding && (
        <NewTodoModal onClose={() => setAdding(false)} onCreate={board.addTodo} />
      )}
    </div>
  );
}
