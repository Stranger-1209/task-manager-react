"use client";

import { useTaskStore } from "@/store/taskStore";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const tasks = useTaskStore((s) => s.tasks);
  const activeFilter = useTaskStore((s) => s.activeFilter);

  const filtered = tasks.filter((t) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Pending") return t.status === "pending";
    if (activeFilter === "Done") return t.status === "done";
    return true;
  });

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400 text-sm">
        No tasks yet. Add one above!
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400 text-sm">
        No tasks match the &quot;{activeFilter}&quot; filter.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {filtered.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
