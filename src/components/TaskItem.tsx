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
    <li>
      <input type="checkbox" checked={completed} onChange={onToggle} />
      {isEditing ? (
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
          autoFocus
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          style={{ textDecoration: completed ? 'line-through' : 'none' }}
        >
          {text}
        </span>
      )}
      <button type="button" onClick={onDelete} aria-label="Удалить">
        🗑
      </button>
    </li>
  )
}
