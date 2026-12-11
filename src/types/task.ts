export type Priority = "LOW" | "MEDIUM" | "HIGH";

export type Task ={
    id: number;
    title: string;
    description: string| null;
    done: boolean;
    priority: Priority;
    dueDate: Date | null;
    createdAt: Date;
}