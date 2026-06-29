// สถานะและ logic ของกระดาน Time Slotting: รายการ TO-DO, ช่วงเวลา (slots),
// การลากวาง, เมนูส่งงานเข้า slot และการแก้เวลา — เก็บลง localStorage อัตโนมัติ
import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_TODOS, DEFAULT_SLOTS } from "../lib/constants.js";
import { loadStored, saveStored } from "../lib/storage.js";
import { clampHour, nextSlot, sortSlots } from "../lib/slots.js";

const TODO_TARGET = "todo";

function initialBoard() {
  const stored = loadStored();
  if (stored && Array.isArray(stored.todos) && Array.isArray(stored.slots)) {
    return { todos: stored.todos, slots: stored.slots };
  }
  return { todos: DEFAULT_TODOS, slots: DEFAULT_SLOTS };
}

export function useBoard() {
  const [{ todos, slots }, setBoard] = useState(initialBoard);
  const [dragOverId, setDragOverId] = useState(null);
  const [assignId, setAssignId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editStart, setEditStart] = useState(9);
  const [editEnd, setEditEnd] = useState(10);

  const dragId = useRef(null);
  // ตัวนับลำดับ slot ใช้กำหนดตัวอักษร (A, B, C, ...) ของ slot ใหม่
  const seq = useRef(slots.length);

  // เก็บลง localStorage ทุกครั้งที่กระดานเปลี่ยน
  useEffect(() => {
    saveStored({ todos, slots });
  }, [todos, slots]);

  // ---- ย้ายงานระหว่าง TO-DO กับ slots ----
  const moveTask = useCallback((id, targetId) => {
    if (!id) return;
    setBoard((b) => {
      let task = null;
      const todos = b.todos.filter((t) => {
        if (t.id === id) {
          task = t;
          return false;
        }
        return true;
      });
      const slots = b.slots.map((sl) => {
        const tasks = sl.tasks.filter((t) => {
          if (t.id === id) {
            task = t;
            return false;
          }
          return true;
        });
        return { ...sl, tasks };
      });
      if (!task) return b;

      if (targetId === TODO_TARGET) {
        todos.push(task);
      } else {
        const sl = slots.find((x) => x.id === targetId);
        if (sl) {
          sl.tasks = [...sl.tasks, task];
          // อัตโนมัติ: เติมงาน "พัก" ต่อท้ายทุกครั้งที่ส่งงาน (ยกเว้นงานพักเอง)
          if (task.tag !== "BREAK") {
            const bid = "auto" + Date.now() + Math.floor(Math.random() * 1000);
            sl.tasks = [...sl.tasks, { id: bid, title: "พัก", tag: "BREAK", auto: true }];
          }
        }
      }
      return { todos, slots };
    });
  }, []);

  // ---- drag & drop ----
  const setDrag = useCallback((id, e) => {
    dragId.current = id;
    try {
      e.dataTransfer.setData("text/plain", id);
      e.dataTransfer.effectAllowed = "move";
    } catch {
      /* ignore */
    }
  }, []);

  const clearDrag = useCallback(() => {
    dragId.current = null;
    setDragOverId(null);
  }, []);

  const overTarget = useCallback((id, e) => {
    e.preventDefault();
    setDragOverId((cur) => (cur === id ? cur : id));
  }, []);

  const leaveTarget = useCallback((id) => {
    setDragOverId((cur) => (cur === id ? null : cur));
  }, []);

  const drop = useCallback(
    (targetId, e) => {
      if (e) e.preventDefault();
      const id = dragId.current;
      dragId.current = null;
      setDragOverId(null);
      moveTask(id, targetId);
    },
    [moveTask]
  );

  // ---- เมนูส่งงานเข้า slot (แทนการลากวาง) ----
  const toggleAssign = useCallback((id) => {
    setAssignId((cur) => (cur === id ? null : id));
  }, []);

  const assignTo = useCallback(
    (taskId, slotId) => {
      moveTask(taskId, slotId);
      setAssignId(null);
    },
    [moveTask]
  );

  const removeTask = useCallback(
    (id) => {
      moveTask(id, TODO_TARGET);
    },
    [moveTask]
  );

  // ---- เพิ่มงานใหม่ลงรายการ TO-DO ----
  const addTodo = useCallback((title, tag) => {
    const text = (title || "").trim();
    if (!text) return;
    setBoard((b) => {
      const id = "u" + Date.now() + Math.floor(Math.random() * 1000);
      return { ...b, todos: [...b.todos, { id, title: text, tag }] };
    });
  }, []);

  // ---- ลบงานออกจากรายการ TO-DO ถาวร (กรณีไม่ทำแล้ว) ----
  const deleteTodo = useCallback((id) => {
    setBoard((b) => ({ ...b, todos: b.todos.filter((t) => t.id !== id) }));
  }, []);

  // ---- เพิ่ม slot ----
  const addSlot = useCallback(() => {
    setBoard((b) => {
      const slot = nextSlot(b.slots, seq.current);
      seq.current += 1;
      return { ...b, slots: [...b.slots, slot] };
    });
  }, []);

  // ---- แก้เวลา slot ----
  const startEdit = useCallback((slot) => {
    setEditingId(slot.id);
    setEditStart(slot.startH);
    setEditEnd(slot.endH);
  }, []);

  const cancelEdit = useCallback(() => setEditingId(null), []);
  const onEditStart = useCallback((e) => setEditStart(clampHour(e.target.value, 0, 23)), []);
  const onEditEnd = useCallback((e) => setEditEnd(clampHour(e.target.value, 1, 24)), []);

  const saveEdit = useCallback(() => {
    setBoard((b) => {
      const slots = sortSlots(
        b.slots.map((sl) =>
          sl.id === editingId ? { ...sl, startH: editStart, endH: editEnd } : sl
        )
      );
      return { ...b, slots };
    });
    setEditingId(null);
  }, [editingId, editStart, editEnd]);

  return {
    todos,
    slots,
    dragOverId,
    assignId,
    editingId,
    editStart,
    editEnd,
    // drag & drop
    setDrag,
    clearDrag,
    overTarget,
    leaveTarget,
    drop,
    TODO_TARGET,
    // assign menu
    toggleAssign,
    assignTo,
    removeTask,
    addTodo,
    deleteTodo,
    // slots
    addSlot,
    startEdit,
    cancelEdit,
    onEditStart,
    onEditEnd,
    saveEdit,
  };
}
