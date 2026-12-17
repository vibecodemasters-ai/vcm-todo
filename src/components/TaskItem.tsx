import { useState } from 'react'

type Props = {
  text: string
  completed: boolean
  onToggle: () => void
  onDelete: () => void
  onEdit: (text: string) => void
}

export function TaskItem({ text, completed, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(text)

  function startEditing() {
    setDraft(text)
    setIsEditing(true)
  }

  function save() {
    const value = draft.trim()
    if (value && value !== text) onEdit(value)
    setIsEditing(false)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') save()
    if (event.key === 'Escape') setIsEditing(false)
  }

  return (
    <li className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
      <input
        type="checkbox"
        checked={completed}
        onChange={onToggle}
        className="h-5 w-5 shrink-0 accent-indigo-600"
      />
      {isEditing ? (
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
          autoFocus
          className="min-w-0 flex-1 rounded-lg border border-indigo-300 px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-200"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          className={`min-w-0 flex-1 break-words ${completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}
        >
          {text}
        </span>
      )}
      <button
        type="button"
        onClick={onDelete}
        aria-label="Удалить"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg hover:bg-red-50"
      >
        🗑
      </button>
    </li>
  )
}
