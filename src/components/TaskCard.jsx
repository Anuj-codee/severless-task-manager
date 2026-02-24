import { Trash2, Edit2, Calendar, Flag } from 'lucide-react'
import { useState } from 'react'

const priorityColors = {
  high: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-700 dark:text-red-400', border: 'border-red-200 dark:border-red-900' },
  medium: { bg: 'bg-yellow-50 dark:bg-yellow-900/20', text: 'text-yellow-700 dark:text-yellow-400', border: 'border-yellow-200 dark:border-yellow-900' },
  low: { bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-green-700 dark:text-green-400', border: 'border-green-200 dark:border-green-900' },
}

export default function TaskCard({ task, onUpdate, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)
  const priorityColor = priorityColors[task.priority] || priorityColors.low

  const handleSave = () => {
    if (editedTitle.trim()) {
      onUpdate({ ...task, title: editedTitle })
      setIsEditing(false)
    }
  }

  const handleToggleComplete = () => {
    onUpdate({ ...task, completed: !task.completed })
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'No date'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    } catch {
      return 'No date'
    }
  }

  return (
    <div className={`p-4 rounded-lg border-2 transition ${ task.completed ? 'bg-gray-50 dark:bg-slate-900/50 border-gray-200 dark:border-slate-800' : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700'}`}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggleComplete}
          className="mt-1 w-5 h-5 rounded border-gray-300 dark:border-slate-700 cursor-pointer accent-blue-600 dark:accent-blue-500"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              onBlur={handleSave}
              autoFocus
              className="w-full px-2 py-1 border border-blue-500 dark:border-blue-400 rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
            />
          ) : (
            <h3 className={`font-semibold text-gray-900 dark:text-white break-words ${ task.completed ? 'line-through text-gray-400 dark:text-gray-600' : ''}`}>
              {task.title}
            </h3>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-3 mt-3">
            {/* Priority Badge */}
            <div className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border ${priorityColor.bg} ${priorityColor.text} ${priorityColor.border}`}>
              <Flag className="w-3 h-3" />
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </div>

            {/* Status Badge */}
            <div className={`px-2 py-1 rounded text-xs font-medium border ${
              task.completed
                ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900'
                : 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900'
            }`}>
              {task.completed ? 'Completed' : 'Pending'}
            </div>

            {/* Date */}
            <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
              <Calendar className="w-3 h-3" />
              {formatDate(task.deadline)}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded transition text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.taskId)}
            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
