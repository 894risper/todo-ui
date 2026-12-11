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
export type NewTask={
    title: string;
    description?: string |null;
    priority: Priority;
    dueDate?: Date | null;
}