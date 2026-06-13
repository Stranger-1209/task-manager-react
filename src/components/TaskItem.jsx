"use client";

import { useTaskStore } from "@/store/taskStore";

const priorityStyle = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-green-100 text-green-600",
};

export default function TaskItem({ task }) {
  const toggleDone = useTaskStore((s) => s.toggleDone);

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border px-5 py-4 flex items-center gap-4 transition-all ${
        task.status === "done" ? "opacity-60" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.status === "done"}
        onChange={() => toggleDone(task.id)}
        className="w-5 h-5 accent-indigo-600 cursor-pointer flex-shrink-0"
      />

      <span
        className={`flex-1 text-sm font-medium ${
          task.status === "done"
            ? "line-through text-gray-400"
            : "text-gray-800"
        }`}
      >
        {task.title}
      </span>

      <span
        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${priorityStyle[task.priority]}`}
      >
        {task.priority}
      </span>

      <span
        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
          task.status === "done"
            ? "bg-indigo-100 text-indigo-600"
            : "bg-gray-100 text-gray-500"
        }`}
      >
        {task.status}
      </span>
    </div>
  );
}
