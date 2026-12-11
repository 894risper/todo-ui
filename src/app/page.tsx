import { TaskList } from "@/components/tasks/task-list";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">To-Do Manager</h1>
      <TaskList />
    </main>
  );
}