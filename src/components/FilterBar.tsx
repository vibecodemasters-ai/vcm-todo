export type Filter = 'all' | 'active' | 'done'

const LABELS: Record<Filter, string> = {
  all: 'Все',
  active: 'Активные',
  done: 'Выполненные',
}

type Props = {
  value: Filter
  activeCount: number
  onChange: (value: Filter) => void
}

export function FilterBar({ value, activeCount, onChange }: Props) {
  return (
    <div>
      <span>Осталось: {activeCount}</span>
      {(Object.keys(LABELS) as Filter[]).map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
          style={{ fontWeight: value === filter ? 'bold' : 'normal' }}
        >
          {LABELS[filter]}
        </button>
      ))}
    </div>
  )
}
