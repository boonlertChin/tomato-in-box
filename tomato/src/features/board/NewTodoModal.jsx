// Modal สำหรับสร้างงานใหม่ลงรายการ TO-DO — กรอกชื่องาน + เลือกแท็ก
import { useEffect, useRef, useState } from "react";
import { TAG_OPTIONS, tagColors } from "../../lib/constants.js";

export default function NewTodoModal({ onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState(TAG_OPTIONS[0].tag);
  const inputRef = useRef(null);

  // โฟกัสช่องกรอกทันทีที่เปิด และปิดด้วยปุ่ม Esc
  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const canCreate = title.trim().length > 0;

  function submit() {
    if (!canCreate) return;
    onCreate(title, tag);
    onClose();
  }

  return (
    <div
      onMouseDown={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(4,10,14,.7)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        zIndex: 50,
      }}
    >
      <div
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 380,
          background: "#16242e",
          border: "1px solid rgba(255,255,255,.1)",
          borderRadius: 18,
          padding: "24px 22px",
          boxShadow: "0 18px 50px rgba(0,0,0,.55)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ font: "700 17px 'IBM Plex Sans Thai',sans-serif", color: "#eef4f5" }}>
          สร้างงานใหม่
        </div>

        {/* ชื่องาน */}
        <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ font: "600 12px 'IBM Plex Sans Thai',sans-serif", color: "#8aa0a8", letterSpacing: ".03em" }}>
            ชื่องาน
          </span>
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="เช่น Coding: โค้ด Core Logic"
            style={{
              background: "#101c24",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 10,
              padding: "11px 12px",
              color: "#eef4f5",
              font: "500 14px 'IBM Plex Sans Thai',sans-serif",
              outline: "none",
            }}
          />
        </label>

        {/* เลือกแท็ก */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ font: "600 12px 'IBM Plex Sans Thai',sans-serif", color: "#8aa0a8", letterSpacing: ".03em" }}>
            ประเภทงาน
          </span>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {TAG_OPTIONS.map((opt) => {
              const c = tagColors(opt.tag);
              const active = tag === opt.tag;
              return (
                <button
                  key={opt.tag}
                  onClick={() => setTag(opt.tag)}
                  style={{
                    flex: 1,
                    minWidth: 96,
                    border: `1px solid ${active ? c.fg : "rgba(255,255,255,.1)"}`,
                    background: active ? c.bg : "#101c24",
                    color: active ? c.fg : "#aebfc6",
                    borderRadius: 10,
                    padding: "10px 8px",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <span style={{ font: "600 11px 'IBM Plex Mono',monospace", letterSpacing: ".06em" }}>
                    {opt.tag}
                  </span>
                  <span style={{ font: "500 12px 'IBM Plex Sans Thai',sans-serif" }}>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ปุ่ม */}
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 4 }}>
          <button
            onClick={onClose}
            style={{
              border: "1px solid rgba(255,255,255,.12)",
              background: "transparent",
              color: "#aebfc6",
              borderRadius: 10,
              padding: "10px 16px",
              font: "600 13px 'IBM Plex Sans Thai',sans-serif",
              cursor: "pointer",
            }}
          >
            ยกเลิก
          </button>
          <button
            onClick={submit}
            disabled={!canCreate}
            style={{
              border: "none",
              background: canCreate ? "#2dd4bf" : "rgba(45,212,191,.25)",
              color: canCreate ? "#062b27" : "#5e8c85",
              borderRadius: 10,
              padding: "10px 18px",
              font: "700 13px 'IBM Plex Sans Thai',sans-serif",
              cursor: canCreate ? "pointer" : "not-allowed",
            }}
          >
            สร้างงาน
          </button>
        </div>
      </div>
    </div>
  );
}
