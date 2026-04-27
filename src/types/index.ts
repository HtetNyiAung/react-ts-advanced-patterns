import { z } from 'zod';

export const PrioritySchema = z.enum(['Low', 'Medium', 'High']);
export type Priority = z.infer<typeof PrioritySchema>;

export const TaskSchema = z.object({
  id: z.string(),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  priority: PrioritySchema,
  completed: z.boolean().default(false),
  createdAt: z.string(),
});

export type Task = z.infer<typeof TaskSchema>;

export type CreateTaskInput = Omit<Task, 'id' | 'createdAt'>;

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}
