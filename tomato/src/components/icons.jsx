// ไอคอน SVG ที่ใช้ซ้ำในกระดาน (ยกมาจากดีไซน์ต้นฉบับ)

export function AssignIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </svg>
  );
}

export function EditIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

// ไอคอนมะเขือเทศ — ใช้กำกับงาน "พัก" ที่ระบบเติมให้อัตโนมัติ
export function TomatoIcon({ width = 16, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 30" style={{ flex: "none" }} aria-hidden="true">
      <path d="M8 15 L4.5 28.5 L8.8 25.2 L12 28.5 L12 15 Z" fill="#c0271a" />
      <path d="M16 15 L19.5 28.5 L15.2 25.2 L12 28.5 L12 15 Z" fill="#f5311c" />
      <circle cx="12" cy="11" r="10.5" fill="#f5c211" />
      <circle cx="12" cy="11" r="6.8" fill="#d4a017" />
      <circle cx="12" cy="11" r="4.6" fill="#f5c211" />
    </svg>
  );
}
