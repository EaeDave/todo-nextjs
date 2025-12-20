import { z } from 'zod'

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required.').max(100, 'Title is too long.'),
  description: z.string().optional(),
})

export const taskSchema = createTaskSchema.extend({
  id: z.number(),
  completed: z.boolean().default(false),
  createdAt: z.date().default(() => new Date()),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type Task = z.infer<typeof taskSchema>
