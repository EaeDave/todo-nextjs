'use server'

import { Task, CreateTaskInput, createTaskSchema } from '../lib/schemas'

const tasks: Task[] = []

export async function createTask(input: CreateTaskInput) {
  const validatedData = createTaskSchema.parse(input)

  const newTask: Task = {
    ...validatedData,
    id: Date.now(),
    completed: false,
    createdAt: new Date(),
  }

  tasks.push(newTask)

  return newTask
}

export async function listTasks() {
  return tasks
}

export async function finishTask() {
  //
}

export async function deleteTask() {
  //
}
