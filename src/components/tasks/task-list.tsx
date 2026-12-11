"use client";

import { useTasks } from "@/hooks/use-tasks";
import { PriorityBadge } from "@/components/tasks/priority-badge";
import { TaskForm } from "@/components/tasks/task-form";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function formatDueDate(dueDate: string | Date | null | undefined) {
  if (!dueDate) return "-";
  return typeof dueDate === "string" ? dueDate : dueDate.toLocaleDateString();
}

export function TaskList() {
  const { tasks, loading, error, reload } = useTasks();

  let content;
  if (loading) {
    content = <p>Loading tasks...</p>;
  } else if (error) {
    content = <p className="text-red-600">Error: {error}</p>;
  } else if (tasks.length === 0) {
    content = <p>No tasks yet.</p>;
  } else {
    content = (
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead className="hidden sm:table-cell">Due date</TableHead>
              <TableHead className="hidden md:table-cell">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="whitespace-normal break-words font-medium">
                  {task.title}
                  <span className="mt-1 block text-xs font-normal text-muted-foreground sm:hidden">
                    {task.dueDate ? `Due ${task.dueDate}` : "No due date"}
                    {" · "}
                    {task.done ? "Done" : "Pending"}
                  </span>
                </TableCell>
                <TableCell>
                  <PriorityBadge priority={task.priority} />
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  {formatDueDate(task.dueDate)}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {task.done ? "Done" : "Pending"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <TaskForm onCreated={reload} />
      {content}
    </div>
  );
}