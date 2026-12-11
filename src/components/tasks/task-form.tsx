"use client";

import { useForm } from "react-hook-form";
import { createTask } from "@/lib/api";
import type { Priority } from "@/types/task";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormValues = {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
};

const defaultValues: FormValues = {
  title: "",
  description: "",
  priority: "MEDIUM",
  dueDate: "",
};

export function TaskForm({ onCreated }: { onCreated: () => void }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues });

  async function onSubmit(values: FormValues) {
    try {
      await createTask({
        title: values.title.trim(),
        description: values.description.trim() || null,
        priority: values.priority,
        dueDate: values.dueDate ? new Date(values.dueDate) : null,
      });
      reset();
      onCreated();
    } catch (err) {
      setError("root", {
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-lg border p-4"
    >
      <h2 className="text-lg font-semibold">Add a task</h2>

      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          placeholder="What needs to be done?"
          {...register("title", {
            required: "Title is required",
            validate: (v) => v.trim() !== "" || "Title is required",
            maxLength: {
              value: 150,
              message: "Title must be at most 150 characters",
            },
          })}
        />
        {errors.title && (
          <p className="text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description (optional)</Label>
        <Textarea
          id="description"
          {...register("description", {
            maxLength: {
              value: 2000,
              message: "Description must be at most 2000 characters",
            },
          })}
        />
        {errors.description && (
          <p className="text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="priority">Priority</Label>
          <select
            id="priority"
            {...register("priority")}
            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dueDate">Due date (optional)</Label>
          <Input id="dueDate" type="date" {...register("dueDate")} />
        </div>
      </div>

      {errors.root && (
        <p className="text-sm text-red-600">{errors.root.message}</p>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Add task"}
      </Button>
    </form>
  );
}