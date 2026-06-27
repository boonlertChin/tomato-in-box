// ป้ายแท็กของงาน (DEEP / ADMIN / BREAK) พร้อมสีตามแท็ก
import { tagColors } from "../lib/constants.js";

export default function TagBadge({ tag }) {
  const c = tagColors(tag);
  return (
    <div
      style={{
        font: "600 10px 'IBM Plex Mono',monospace",
        letterSpacing: ".06em",
        padding: "4px 8px",
        borderRadius: 6,
        background: c.bg,
        color: c.fg,
      }}
    >
      {tag}
    </div>
  );
}
