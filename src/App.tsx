import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { AddTaskForm } from './components/AddTaskForm'
import { TaskItem } from './components/TaskItem'
import './App.css'

type Task = {
  id: string
  text: string
  completed: boolean
}

const STORAGE_KEY = 'tasks'

function loadTasks(): Task[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return []
  try {
    return JSON.parse(saved) as Task[]
  } catch {
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask(text: string) {
    setTasks([...tasks, { id: crypto.randomUUID(), text, completed: false }])
  }

  function toggleTask(id: string) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  function editTask(id: string, text: string) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, text } : task)))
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
            onEdit={(text) => editTask(task.id, text)}
          />
        ))}
      </ul>
    </main>
  )
}

export default App
