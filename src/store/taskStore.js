import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: "All",

      addTask: (title, priority) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: crypto.randomUUID(),
              title,
              priority,
              status: "pending",
              createdAt: Date.now(),
            },
          ],
        })),

      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? { ...t, status: t.status === "done" ? "pending" : "done" }
              : t
          ),
        })),

      setFilter: (filter) => set({ activeFilter: filter }),
    }),
    {
      name: "task-manager-storage",
    }
  )
);
