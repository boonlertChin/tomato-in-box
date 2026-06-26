// เสียงแจ้งเตือนด้วย Web Audio API (ไม่ต้องโหลดไฟล์เสียง ใช้ได้ตอน offline)

export function playBeep(ctx, freq = 880, duration = 0.4, volume = 0.5) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.value = freq;
  osc.type = "sine";
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

// เสียงครบเวลา: ไล่โน้ตขึ้น 3 ตัว
export function playDone(ctx) {
  if (!ctx) return;
  [660, 880, 1100].forEach((f, i) => {
    setTimeout(() => playBeep(ctx, f, 0.5, 0.4), i * 400);
  });
}
