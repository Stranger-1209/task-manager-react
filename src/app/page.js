import AddTaskForm from "@/components/AddTaskForm";
import FilterBar from "@/components/FilterBar";
import TaskList from "@/components/TaskList";

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
        <p className="text-gray-500 text-sm mt-1">
          Add tasks, set priorities, track progress.
        </p>
      </div>

      <AddTaskForm />
      <FilterBar />
      <TaskList />
    </main>
  );
}
