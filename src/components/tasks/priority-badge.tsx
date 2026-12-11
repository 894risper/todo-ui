import { Badge } from "@/components/ui/badge";
import type { Priority } from "@/types/task";

const styles: Record<Priority, string> = {
  LOW: "border-green-300 bg-green-100 text-green-800 dark:border-green-700 dark:bg-green-950 dark:text-green-300",
  MEDIUM: "border-yellow-300 bg-yellow-100 text-yellow-800 dark:border-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
  HIGH: "border-red-300 bg-red-100 text-red-800 dark:border-red-700 dark:bg-red-950 dark:text-red-300",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <Badge variant="outline" className={styles[priority]}>
      {priority}
    </Badge>
  );
}