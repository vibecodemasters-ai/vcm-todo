import { useState } from 'react'
import { Header } from './components/Header'
import { AddTaskForm } from './components/AddTaskForm'
import { TaskItem } from './components/TaskItem'
import './App.css'

type Task = {
  id: string
  text: string
  completed: boolean
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])

  function addTask(text: string) {
    setTasks([...tasks, { id: crypto.randomUUID(), text, completed: false }])
  }

  function toggleTask(id: string) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <main>
      <Header />
      <AddTaskForm onAdd={addTask} />
      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            text={task.text}
            completed={task.completed}
            onToggle={() => toggleTask(task.id)}
            onDelete={() => deleteTask(task.id)}
          />
        ))}
      </ul>
    </main>
  )
}

export default App
