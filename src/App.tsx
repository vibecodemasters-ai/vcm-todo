import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { AddTaskForm } from './components/AddTaskForm'
import { TaskItem } from './components/TaskItem'
import { FilterBar, type Filter } from './components/FilterBar'

type Task = {
  id: string
  text: string
  completed: boolean
}

const STORAGE_KEY = 'tasks'
const FILTER_KEY = 'filter'

function loadTasks(): Task[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return []
  try {
    return JSON.parse(saved) as Task[]
  } catch {
    return []
  }
}

function loadFilter(): Filter {
  const saved = localStorage.getItem(FILTER_KEY)
  return saved === 'active' || saved === 'done' ? saved : 'all'
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [filter, setFilter] = useState<Filter>(loadFilter)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem(FILTER_KEY, filter)
  }, [filter])

  const activeCount = tasks.filter((task) => !task.completed).length
  const visibleTasks = tasks.filter((task) =>
    filter === 'active' ? !task.completed : filter === 'done' ? task.completed : true,
  )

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
    <main className="mx-auto min-h-screen max-w-xl bg-slate-50 px-4 py-8">
      <Header />
      <AddTaskForm onAdd={addTask} />
      <FilterBar value={filter} activeCount={activeCount} onChange={setFilter} />
      <ul className="flex flex-col gap-2">
        {visibleTasks.map((task) => (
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
