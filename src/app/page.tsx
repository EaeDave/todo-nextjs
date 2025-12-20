import { createTask, listTasks } from './actions/tasks'

export default async function Home() {
  const newTask = await createTask({ title: 'Teste' })

  const allTasks = await listTasks()

  return (
    <div>
      <h1>Teste Server Actions</h1>
      <p>Tarefa criada: {JSON.stringify(newTask)}</p>
      <b></b>
      <p>
        Todas as tarefas: <b></b>
        {JSON.stringify(allTasks)} <b></b>
      </p>
    </div>
  )
}
