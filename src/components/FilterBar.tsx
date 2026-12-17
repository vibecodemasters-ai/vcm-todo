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
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <span className="w-full text-sm text-slate-500 sm:mr-auto sm:w-auto">Осталось: {activeCount}</span>
      {(Object.keys(LABELS) as Filter[]).map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
          className={`rounded-full px-3 py-1.5 text-sm ${
            value === filter ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 shadow-sm'
          }`}
        >
          {LABELS[filter]}
        </button>
      ))}
    </div>
  )
}
