// นาฬิกาอนาล็อกแบบ SVG เดินตามเวลาที่ส่งเข้ามาทาง prop `date`
export default function AnalogClock({ date }) {
  const now = date || new Date();
  const hours = now.getHours() % 12;
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  const cx = 150, cy = 150, r = 140;

  const handEnd = (deg, len) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + len * Math.cos(rad), y: cy + len * Math.sin(rad) };
  };

  const hourEnd = handEnd(hourDeg, 75);
  const minEnd = handEnd(minuteDeg, 105);
  const secEnd = handEnd(secondDeg, 118);

  const numbers = [];
  for (let i = 1; i <= 12; i++) {
    const deg = i * 30 - 90;
    const rad = (deg * Math.PI) / 180;
    const nx = cx + 118 * Math.cos(rad);
    const ny = cy + 118 * Math.sin(rad);
    numbers.push({ n: i, x: nx, y: ny });
  }

  return (
    <svg viewBox="0 0 300 300" style={{ width: "100%", maxWidth: 320 }}>
      <defs>
        <radialGradient id="clockFace" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e8e8e8" />
        </radialGradient>
        <radialGradient id="clockRim" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#aaa" />
          <stop offset="50%" stopColor="#777" />
          <stop offset="100%" stopColor="#444" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r + 6} fill="url(#clockRim)" />
      <circle cx={cx} cy={cy} r={r} fill="url(#clockFace)" />
      {/* tick marks */}
      {Array.from({ length: 60 }, (_, i) => {
        const a = ((i * 6 - 90) * Math.PI) / 180;
        const isMajor = i % 5 === 0;
        const r1 = isMajor ? 125 : 130;
        const r2 = 138;
        return (
          <line
            key={i}
            x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)}
            x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)}
            stroke="#555" strokeWidth={isMajor ? 2 : 1}
          />
        );
      })}
      {numbers.map(({ n, x, y }) => (
        <text key={n} x={x} y={y} textAnchor="middle" dominantBaseline="central"
          fontSize="18" fontFamily="Arial, sans-serif" fontWeight="500" fill="#222">
          {n}
        </text>
      ))}
      {/* hour hand */}
      <line x1={cx} y1={cy} x2={hourEnd.x} y2={hourEnd.y}
        stroke="#111" strokeWidth={7} strokeLinecap="round" />
      {/* minute hand */}
      <line x1={cx} y1={cy} x2={minEnd.x} y2={minEnd.y}
        stroke="#111" strokeWidth={5} strokeLinecap="round" />
      {/* second hand */}
      <line x1={cx} y1={cy} x2={secEnd.x} y2={secEnd.y}
        stroke="#e53935" strokeWidth={2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={7} fill="#222" />
      <circle cx={cx} cy={cy} r={3} fill="#e53935" />
    </svg>
  );
}
