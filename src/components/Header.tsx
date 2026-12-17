const today = new Date().toLocaleDateString('ru-RU', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function Header() {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold text-slate-900">Мой день</h1>
      <p className="mt-1 text-sm text-slate-500 first-letter:uppercase">{today}</p>
    </header>
  )
}
