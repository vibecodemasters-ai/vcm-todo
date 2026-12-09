import { useState } from 'react'
import { Header } from './components/Header'
import { AddTaskForm } from './components/AddTaskForm'
import './App.css'

function App() {
  const [tasks, setTasks] = useState<string[]>([])

  function addTask(text: string) {
    setTasks([...tasks, text])
  }

  return (
    <main>
      <Header />
      <AddTaskForm onAdd={addTask} />
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </main>
  )
}

export default App
