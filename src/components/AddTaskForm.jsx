"use client";

import { useState } from "react";
import { useTaskStore } from "@/store/taskStore";

const PRIORITIES = ["Low", "Medium", "High"];

export default function AddTaskForm() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const addTask = useTaskStore((s) => s.addTask);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    addTask(trimmed, priority);
    setTitle("");
    setPriority("Medium");
  };

  const priorityColor = (p) => {
    if (priority !== p) return "bg-white text-gray-500 border-gray-300 hover:border-gray-400";
    if (p === "High") return "bg-red-500 text-white border-red-500";
    if (p === "Medium") return "bg-yellow-400 text-white border-yellow-400";
    return "bg-green-500 text-white border-green-500";
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow p-6 mb-6 flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold text-gray-700">Add New Task</h2>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title (required)"
        className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        required
      />

      <div className="flex gap-3 items-center">
        <label className="text-sm font-medium text-gray-600">Priority:</label>
        {PRIORITIES.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPriority(p)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${priorityColor(p)}`}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        type="submit"
        className="self-end bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2 rounded-lg transition-colors"
      >
        Add Task
      </button>
    </form>
  );
}
