"use client";

import { useTaskStore } from "@/store/taskStore";

const FILTERS = ["All", "Pending", "Done"];

export default function FilterBar() {
  const activeFilter = useTaskStore((s) => s.activeFilter);
  const setFilter = useTaskStore((s) => s.setFilter);

  return (
    <div className="flex gap-2 mb-4">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
            activeFilter === f
              ? "bg-indigo-600 text-white border-indigo-600"
              : "bg-white text-gray-500 border-gray-300 hover:border-indigo-400"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
