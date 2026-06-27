// เสียงแจ้งเตือนด้วย Web Audio API (ไม่ต้องโหลดไฟล์เสียง ใช้ได้ตอน offline)

let ctx = null;

// สร้าง/ปลุก AudioContext — ต้องเรียกจาก user gesture ครั้งแรกเพื่อให้เล่นเสียงได้
export function ensureAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

// เล่นลำดับโน้ต: แต่ละตัว { freq, type } ห่างกัน step วินาที
function playSequence(notes, step, type = "sine") {
  const ac = ensureAudio();
  if (!ac) return;
  try {
    notes.forEach((freq, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const t0 = ac.currentTime + i * step;
      osc.frequency.value = freq;
      osc.type = type;
      osc.connect(gain);
      gain.connect(ac.destination);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
      osc.start(t0);
      osc.stop(t0 + step);
    });
  } catch {
    /* ignore audio errors */
  }
}

// เสียงครบเวลา (จบช่วงโฟกัส/พัก)
export function beep() {
  playSequence([660, 880], 0.22, "sine");
}

// เสียงเตือนหลับ — โน้ตนุ่มกว่า
export function chime() {
  playSequence([523, 523, 392], 0.3, "triangle");
}
