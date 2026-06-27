// หน้าจอหลัก — ประกอบกระดาน Time Slotting กับตัวจับเวลา Pomodoro
// (overlay จะแสดงเมื่อกด "เริ่มโฟกัส" จากการ์ดงานใน slot)
import { useBoard } from "./hooks/useBoard.js";
import { usePomodoro } from "./hooks/usePomodoro.js";
import Board from "./features/board/Board.jsx";
import PomodoroTimer from "./features/timer/PomodoroTimer.jsx";

export default function App() {
  const board = useBoard();
  const pomodoro = usePomodoro();

  return (
    <>
      <Board board={board} onStartTask={pomodoro.start} />
      {pomodoro.view === "timer" && <PomodoroTimer pomodoro={pomodoro} />}
    </>
  );
}
