import type { Task, NewTask } from "@/types/task";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export async function getTasks(): Promise<Task[]> {
  const res = await fetch(`${API_URL}/tasks`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to load tasks (${res.status})`);
  }
  return res.json();
}
export async function createTask(newTask:NewTask):Promise<Task>{
    const res = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newTask)
    });
    if (!res.ok) {
        throw new Error(`Failed to create task (${res.status})`);
    }
    return res.json();
}
