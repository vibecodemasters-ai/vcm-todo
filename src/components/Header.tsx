const today = new Date().toLocaleDateString('ru-RU', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function Header() {
  return (
    <header>
      <h1>Мой день</h1>
      <p>{today}</p>
    </header>
  )
}
