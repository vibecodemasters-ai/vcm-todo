type Props = {
  text: string
  completed: boolean
  onToggle: () => void
  onDelete: () => void
}

export function TaskItem({ text, completed, onToggle, onDelete }: Props) {
  return (
    <li>
      <input type="checkbox" checked={completed} onChange={onToggle} />
      <span style={{ textDecoration: completed ? 'line-through' : 'none' }}>{text}</span>
      <button type="button" onClick={onDelete} aria-label="Удалить">
        🗑
      </button>
    </li>
  )
}
