import { useState, useEffect } from 'react'
import { Plus, Trash2, Calendar } from 'lucide-react'
import TaskCard from './TaskCard'

const API_URL = "https://mpeev6of2h.execute-api.ap-south-1.amazonaws.com"

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskPriority, setNewTaskPriority] = useState('medium')
  const [newTaskDeadline, setNewTaskDeadline] = useState('')
  const [loading, setLoading] = useState(false)

  // =========================
  // FETCH TASKS
  // =========================
  const fetchTasks = async () => {
    try {
      setLoading(true)
      const res = await fetch(`${API_URL}/tasks`)
      const data = await res.json()
      setTasks(data || [])
    } catch (err) {
      console.error("Error fetching tasks:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  // =========================
  // ADD TASK
  // =========================
  const handleAddTask = async (e) => {
    e.preventDefault()

    if (!newTaskTitle.trim()) return

    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTaskTitle,
          priority: newTaskPriority,
          deadline: newTaskDeadline
        })
      })

      const createdTask = await res.json()
      setTasks([createdTask, ...tasks])

      setNewTaskTitle('')
      setNewTaskPriority('medium')
      setNewTaskDeadline('')
    } catch (err) {
      console.error("Error adding task:", err)
    }
  }

  // =========================
  // UPDATE TASK
  // =========================
  const handleUpdateTask = async (updatedTask) => {
    try {
      const res = await fetch(
        `${API_URL}/tasks/${updatedTask.taskId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedTask)
        }
      )

      const data = await res.json()

      setTasks(tasks.map((t) =>
        t.taskId === data.taskId ? data : t
      ))
    } catch (err) {
      console.error("Error updating task:", err)
    }
  }

  // =========================
  // DELETE TASK
  // =========================
  const handleDeleteTask = async (taskId) => {
    try {
      await fetch(`${API_URL}/tasks/${taskId}`, {
        method: "DELETE"
      })

      setTasks(tasks.filter((t) => t.taskId !== taskId))
    } catch (err) {
      console.error("Error deleting task:", err)
    }
  }

  // =========================
  // CLEAR COMPLETED
  // =========================
  const handleClearCompleted = async () => {
    const completedTasks = tasks.filter(t => t.completed)

    for (let task of completedTasks) {
      await handleDeleteTask(task.taskId)
    }
  }

  // =========================
  // FILTER
  // =========================
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  }

  return (
   <main className="min-h-screen bg-gray-50 dark:bg-slate-900">
  <div className="max-w-6xl mx-auto px-6 py-8">

    <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
      My Tasks
    </h2>

    {/* Add Task */}
    <form
      onSubmit={handleAddTask}
      className="space-y-4 mb-6 bg-white dark:bg-slate-800 
                 p-6 rounded-xl shadow border 
                 border-gray-200 dark:border-slate-700"
    >
      <input
        type="text"
        value={newTaskTitle}
        onChange={(e) => setNewTaskTitle(e.target.value)}
        placeholder="Task title"
        className="w-full px-4 py-2 rounded-lg border 
                   border-gray-300 dark:border-slate-600
                   bg-white dark:bg-slate-700
                   text-gray-900 dark:text-white
                   placeholder-gray-400 dark:placeholder-slate-400
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="grid grid-cols-2 gap-4">
        <select
          value={newTaskPriority}
          onChange={(e) => setNewTaskPriority(e.target.value)}
          className="px-4 py-2 rounded-lg border 
                     border-gray-300 dark:border-slate-600
                     bg-white dark:bg-slate-700
                     text-gray-900 dark:text-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <input
          type="date"
          value={newTaskDeadline}
          onChange={(e) => setNewTaskDeadline(e.target.value)}
          className="px-4 py-2 rounded-lg border 
                     border-gray-300 dark:border-slate-600
                     bg-white dark:bg-slate-700
                     text-gray-900 dark:text-white
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 
                   transition-all duration-200 
                   text-white py-2 rounded-lg 
                   flex justify-center items-center gap-2 shadow-md"
      >
        <Plus className="w-4 h-4" />
        Add Task
      </button>
    </form>

    {/* Stats */}
    <div className="mb-6 text-gray-800 dark:text-slate-200 space-y-1">
      <p>Total: {stats.total}</p>
      <p>Pending: {stats.pending}</p>
      <p>Completed: {stats.completed}</p>
    </div>

    {/* Task List */}
    {loading ? (
      <p className="text-gray-700 dark:text-slate-300">Loading...</p>
    ) : (
      filteredTasks.map(task => (
        <TaskCard
          key={task.taskId}
          task={task}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
        />
      ))
    )}

  </div>
</main>
  )
}