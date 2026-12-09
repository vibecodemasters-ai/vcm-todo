# Персональный Todo-список — Пошаговый план

## Как читать этот план

Каждый шаг содержит:
- **Технология** — объяснение новой технологии (только когда она появляется впервые)
- **Цель** — одна конкретная вещь, которую ты достигаешь
- **Файлы** — что появляется или меняется
- **Проверка** — команда или действие в браузере
- **Ожидаемый результат** — как выглядит успех
- **Коммит** — сообщение, которое используешь после шага

Шаги выполняются строго по порядку. После каждого шага — коммит.

---

## Шаг 1 — Создать проект: Vite + React + TypeScript

**Что такое Vite?**
Vite — инструмент сборки: он превращает файлы `.tsx` и `.ts` в обычный HTML/CSS/JS, который браузер понимает. Запускает **dev-сервер** (страница обновляется мгновенно при сохранении файла) и **build** (создаёт оптимизированную версию для публикации). TypeScript — надстройка над JavaScript, которая добавляет типы: это как этикетки на коробках — сразу видно, что внутри, и ошибки в именах полей ловятся до запуска программы.

**Цель:** Одной командой создать начальный скелет проекта и убедиться, что он запускается.

**Действие:**
```bash
npm create vite@latest . -- --template react-ts
```
Если спросит подтверждение — ответь `y`. Затем:
```bash
npm install
npm run dev
```

**Файлы, которые появятся:**
```
index.html
package.json
vite.config.ts
tsconfig.json  tsconfig.app.json  tsconfig.node.json
.gitignore
src/
  main.tsx       ← точка входа, монтирует App в index.html
  App.tsx        ← корневой компонент (пока с демо-содержимым)
  App.css
  index.css
  vite-env.d.ts
public/
  vite.svg
```

**Проверка:** `npm run dev`

**Ожидаемый результат:** Терминал показывает `http://localhost:5173/`. В браузере — крутящийся логотип Vite + React. `Ctrl+C` — сервер останавливается.

**Коммит:** `chore: scaffold vite react-ts project`

---

## Шаг 2 — Компонент-заголовок «Мой день»

**Цель:** Создать первый собственный компонент, который показывает название приложения и сегодняшнюю дату. Заодно убрать демо-содержимое скаффолда.

**Файлы, которые меняются:**
- `src/App.css` — очистить полностью (оставить пустым)
- `src/index.css` — очистить полностью (оставить пустым)
- `src/App.tsx` — заменить демо на `<Header />`

**Файлы, которые появятся:**
- `src/components/Header.tsx` — выводит заголовок «Мой день» и сегодняшнюю дату

Дату формируй так:
```ts
new Date().toLocaleDateString('ru-RU', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
```

**Проверка:** `npm run dev`

**Ожидаемый результат:** Страница показывает «Мой день» и дату вроде «среда, 11 декабря». Никаких логотипов.

**Коммит:** `feat: add Header component with today's date`

---

## Шаг 3 — Добавить задачу в список

**Что такое `useState`?**
`useState` — хук React, который хранит данные внутри компонента и при их изменении автоматически перерисовывает страницу. Если хранить в обычной переменной — React об изменении не знает и экран не обновляется. Вызов `useState` возвращает два элемента: текущее значение и функцию для его обновления.

**Цель:** Добавить поле ввода и кнопку. При нажатии задача появляется в списке.

**Файлы, которые появятся:**
- `src/components/AddTaskForm.tsx` — поле ввода + кнопка «Добавить»
- `src/components/TaskList.tsx` — рендерит список задач

**Файлы, которые меняются:**
- `src/App.tsx` — добавить `useState` для хранения массива задач, функцию `addTask`, передать в компоненты

Каждая задача — объект с полями `id: string`, `text: string`, `completed: boolean`. На этом шаге TypeScript выведет тип автоматически из начального значения.

**Проверка:** `npm run dev`

**Ожидаемый результат:**
1. Вводишь текст, нажимаешь «Добавить» — задача появляется под полем ввода
2. Поле ввода очищается после добавления
3. Добавляешь несколько задач — список растёт
4. Перезагружаешь страницу — список исчезает (localStorage ещё не подключён, так и должно быть)

**Коммит:** `feat: add task list with useState`

---

## Шаг 4 — Отметить выполненной и удалить

**Цель:** Добавить чекбокс (выполнено/нет) и кнопку удаления для каждой задачи.

**Файлы, которые появятся:**
- `src/components/TaskItem.tsx` — одна строка: чекбокс, текст задачи, кнопка «Удалить»

**Файлы, которые меняются:**
- `src/App.tsx` — добавить функции `toggleTask(id)` и `deleteTask(id)`, передать в `TaskList`
- `src/components/TaskList.tsx` — передавать колбэки в `TaskItem`

Выполненные задачи должны визуально отличаться: зачёркнутый текст (CSS-класс `line-through` или свойство `text-decoration: line-through`).

**Проверка:** `npm run dev`

**Ожидаемый результат:**
1. Ставишь галочку — текст зачёркивается
2. Снимаешь галочку — зачёркивание убирается
3. Нажимаешь «Удалить» — задача исчезает из списка

**Коммит:** `feat: add toggle complete and delete task`

---

## Шаг 5 — Сохранение в localStorage

**Что такое `localStorage` и `useEffect`?**
`localStorage` — встроенное хранилище браузера: данные остаются после закрытия вкладки и перезагрузки страницы. Хранит только строки, поэтому объекты нужно сериализовать: `JSON.stringify` при записи и `JSON.parse` при чтении. `useEffect` — хук React, который запускает код в ответ на изменение данных: «при каждом изменении списка задач — сохраняй его в localStorage». Второй аргумент (`[tasks]`) говорит, за каким значением следить.

**Цель:** Задачи не пропадают после перезагрузки страницы.

**Файлы, которые меняются:**
- `src/App.tsx`:
  - начальное значение `useState` читается из `localStorage` (если там ничего нет — пустой массив)
  - добавить `useEffect`, который при каждом изменении `tasks` записывает массив в `localStorage` через `JSON.stringify`

**Проверка:** `npm run dev`

**Ожидаемый результат:**
1. Добавляешь задачи
2. Перезагружаешь страницу — задачи остаются
3. Открываешь DevTools → Application → Local Storage — видишь данные в JSON
4. Снимаешь/ставишь галочку, перезагружаешь — состояние выполнения тоже сохранилось

**Коммит:** `feat: persist tasks to localStorage`

---

## Шаг 6 — Тип `Task`

**Зачем выносить тип в отдельный файл?**
Сейчас TypeScript угадывает тип задачи по первому значению в коде. Когда проект растёт и одну и ту же структуру используют несколько файлов, лучше объявить её явно в одном месте. Тогда любая опечатка в имени поля будет поймана сразу — TypeScript покажет ошибку ещё до запуска. Это называется «источник истины»: одно объявление, на которое все ссылаются.

**Цель:** Выделить явный интерфейс `Task` в отдельный файл и использовать его везде.

**Файлы, которые появятся:**
- `src/types.ts`:
```ts
export interface Task {
  id: string
  text: string
  completed: boolean
}
```

**Файлы, которые меняются:**
- `src/App.tsx` — импортировать `Task`, явно типизировать `useState<Task[]>`
- `src/components/TaskItem.tsx` — импортировать `Task`, типизировать props
- `src/components/TaskList.tsx` — импортировать `Task`, типизировать props

**Проверка:** `npm run dev` и `npx tsc --noEmit`

**Ожидаемый результат:** Приложение работает как на шаге 5. `npx tsc --noEmit` завершается без ошибок — это значит TypeScript всё проверил и нашёл порядок.

**Коммит:** `refactor: extract Task interface to types.ts`

---

## Шаг 7 — Стили Tailwind и адаптив

**Что такое Tailwind CSS?**
Tailwind CSS — библиотека стилей: вместо того чтобы писать отдельные `.css` файлы, ты добавляешь готовые классы прямо в JSX — например `text-xl`, `bg-blue-600`, `flex`, `rounded-lg`. Всё оформление рядом с кодом. «Адаптив» означает, что приложение хорошо выглядит и на экране компьютера, и на телефоне.

**Цель:** Привести интерфейс в порядок — шрифты, отступы, цвета, удобные кнопки. Проверить на телефоне.

**Действие:**
```bash
npm install tailwindcss @tailwindcss/vite
```

**Файлы, которые меняются:**
- `vite.config.ts` — добавить плагин `@tailwindcss/vite`:
  ```ts
  import tailwindcss from '@tailwindcss/vite'
  // добавить tailwindcss() в массив plugins
  ```
- `src/index.css` — добавить строку `@import "tailwindcss";`
- `src/components/Header.tsx` — добавить Tailwind-классы
- `src/components/AddTaskForm.tsx` — стилизовать поле и кнопку
- `src/components/TaskItem.tsx` — стилизовать строку, чекбокс, кнопку удалить
- `src/components/TaskList.tsx` — стилизовать список
- `src/App.tsx` — обёртка `max-w-lg mx-auto` для центрирования на широких экранах

**Проверка:** `npm run dev`

**Дополнительно — проверка на телефоне:**
Узнай IP-адрес своего компьютера (Windows: `ipconfig`, ищи «IPv4 Address»). Открой `http://<IP>:5173` на телефоне, подключённом к той же Wi-Fi.

**Ожидаемый результат:** Приложение выглядит аккуратно — есть отступы, цветные кнопки, читаемые шрифты. На телефоне всё помещается и удобно нажимается пальцем.

**Коммит:** `style: add tailwind css and responsive layout`

---

## Шаг 8 — Коммиты и README

**Цель:** Убедиться, что история коммитов чистая, и добавить README — краткое описание проекта для GitHub.

**Файлы, которые появятся:**
- `README.md`

**Содержание README:**
1. Название и описание («Персональный список задач на сегодня»)
2. Скриншот или gif (по желанию)
3. Стек: React, Vite, TypeScript, Tailwind CSS
4. Установка и запуск локально: `npm install` → `npm run dev`
5. Доступные скрипты: `build`, `preview`
6. Ссылка на деплой (добавишь после шага 9 — пока поставь заглушку `TODO`)

**Проверка:** `git log --oneline`

**Ожидаемый результат:** Видишь историю примерно из 7 коммитов — по одному на каждый предыдущий шаг. Сообщения понятные, каждый описывает одну вещь.

**Коммит:** `docs: add README`

---

## Шаг 9 — Деплой на Cloudflare Pages

**Что такое Cloudflare Pages?**
Cloudflare Pages — бесплатный хостинг для статических сайтов (HTML + CSS + JS без сервера). Подключаешь GitHub-репозиторий, и при каждом пуше в `main` Cloudflare сам запускает `npm run build` и выкладывает новую версию за ~60 секунд. Результат — постоянный URL вида `твой-проект.pages.dev`, который открывается с любого устройства.

**Цель:** Приложение доступно по ссылке с телефона.

**Часть A — Создать репозиторий на GitHub:**
1. Зайди на [github.com](https://github.com) → New repository
2. Название `todo-app`, Public, **без** README/.gitignore (они уже есть)
3. Выполни команды из раздела «push an existing repository»:
```bash
git remote add origin https://github.com/ТВО_ИМЯ/todo-app.git
git branch -M main
git push -u origin main
```

**Часть B — Подключить Cloudflare Pages:**
1. Зайди на [dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages → Create application → Pages → Connect to Git
2. Авторизуй GitHub, выбери репозиторий `todo-app`
3. Настройки сборки:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Нажми Save and Deploy

**Проверка:** Cloudflare показывает зелёный статус и выдаёт URL.

**Ожидаемый результат:** Открываешь URL на телефоне — приложение загружается. Добавляешь задачу, перезагружаешь — задача сохранилась.

**Финальный шаг:** Вставь полученный URL в `README.md` вместо заглушки `TODO` и запуши:
```bash
git add README.md
git commit -m "docs: add deploy link to README"
git push
```

---

## Шаг 10 — Редактирование задачи

**Цель:** При нажатии «Редактировать» текст задачи становится полем ввода; «Сохранить» меняет текст, «Отмена» откатывает изменения.

**Файлы, которые меняются:**
- `src/App.tsx` — добавить функцию `editTask(id: string, newText: string)`
- `src/components/TaskItem.tsx` — добавить локальное состояние `isEditing: boolean`; два режима отображения: просмотр и редактирование; выход из редактирования по клавише Escape

**Проверка:** `npm run dev`

**Ожидаемый результат:**
1. Нажимаешь «Редактировать» — текст превращается в поле ввода
2. Меняешь текст, нажимаешь «Сохранить» — текст обновляется
3. Нажимаешь «Редактировать», затем Escape — текст возвращается к исходному
4. Перезагружаешь — отредактированный текст сохранился в localStorage

**Коммит:** `feat: add inline task editing`

---

## Шаг 11 — Фильтры «все / активные / выполненные»

**Цель:** Три кнопки позволяют видеть только нужные задачи; активный фильтр подсвечен.

**Файлы, которые меняются:**
- `src/types.ts` — добавить `export type FilterValue = 'all' | 'active' | 'done'`
- `src/App.tsx` — добавить `useState<FilterValue>('all')`; вычислять `filteredTasks` на основе фильтра

**Файлы, которые появятся:**
- `src/components/FilterBar.tsx` — три кнопки, выделяет активный фильтр; показывает счётчик «X активных»

**Проверка:** `npm run dev`

**Ожидаемый результат:**
1. Переключаешь фильтры — список меняется
2. «Активные» — только задачи без галочки
3. «Выполненные» — только задачи с галочкой
4. «Все» — все задачи
5. При перезагрузке фильтр сбрасывается в «Все» (фильтр не нужно сохранять в localStorage)

**Коммит:** `feat: add task filters (all / active / done)`

---

## Шаг 12 — ESLint

**Что такое ESLint?**
ESLint — линтер: читает код и указывает на паттерны, которые скорее всего приведут к багам. Например, забытая зависимость в `useEffect` или использование переменной до объявления. Это как автоматический ревьюер, который не устаёт.

**Цель:** Убедиться, что `npm run lint` работает и не выдаёт ошибок.

Vite уже добавил ESLint при скаффолдинге — отдельная установка не нужна. Нужно только запустить и исправить всё, что найдёт.

**Файлы, которые меняются:** только если ESLint выдаст предупреждения в существующем коде

**Проверка:**
```bash
npm run lint
```

**Ожидаемый результат:** Терминал не показывает ошибок. Если они есть — исправь по описанию в терминале.

**Коммит:** `chore: fix eslint warnings`
(Если предупреждений не было: `chore: verify eslint passes`)

---

## Шаг 13 — Prettier

**Что такое Prettier?**
Prettier — форматтер: автоматически выравнивает отступы, кавычки, переносы строк во всех файлах. Запускаешь одну команду — и весь код выглядит единообразно. Больше не нужно следить за стилем вручную или спорить с командой о пробелах.

**Цель:** Добавить автоформатирование через `npm run format`.

**Действие:**
```bash
npm install --save-dev prettier eslint-config-prettier
```

**Файлы, которые появятся/меняются:**
- `.prettierrc` — настройки форматирования:
  ```json
  {
    "semi": false,
    "singleQuote": true,
    "tabWidth": 2,
    "trailingComma": "es5",
    "printWidth": 100
  }
  ```
- `eslint.config.js` — добавить `eslint-config-prettier` последним (отключает ESLint-правила, которые конфликтуют с Prettier)
- `package.json` — добавить в `scripts`:
  ```json
  "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
  "format:check": "prettier --check \"src/**/*.{ts,tsx,css}\""
  ```

**Проверка:**
```bash
npm run format
npm run lint
```

**Ожидаемый результат:** `format` перезаписывает файлы и завершается без ошибок. `lint` тоже без ошибок.

**Коммит:** `chore: add prettier and eslint-config-prettier`

---

## Шаг 14 — Тесты с Vitest

**Что такое Vitest?**
Vitest — фреймворк для тестирования. Ты пишешь функции, которые описывают, что должен делать твой код: «при добавлении задачи список увеличивается на 1». Vitest запускает их и сообщает, что прошло, а что нет. Тесты — страховка: когда в будущем изменишь код, тесты сразу покажут, что сломалось.

**Цель:** Настроить тесты и написать первые проверки для ключевой логики.

**Действие:**
```bash
npm install --save-dev vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
```

Пакеты:
- `vitest` — тест-раннер
- `@testing-library/react` — рендерит компоненты в тестах
- `@testing-library/user-event` — эмулирует клики и ввод текста
- `@testing-library/jest-dom` — читаемые проверки вроде `toHaveTextContent()`
- `jsdom` — эмулирует браузерное окружение в Node без настоящего браузера

**Файлы, которые появятся/меняются:**
- `vite.config.ts` — первая строка `/// <reference types="vitest" />` и блок:
  ```ts
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
  }
  ```
- `src/setupTests.ts` — `import '@testing-library/jest-dom'`
- `package.json` — скрипты `"test": "vitest run"` и `"test:watch": "vitest"`
- `src/App.test.tsx` — тесты: добавление задачи, удаление, отметка выполненной, сохранение в localStorage

**Проверка:**
```bash
npm test
```

**Ожидаемый результат:** Все написанные тесты проходят. Терминал показывает `Tests X passed`.

**Коммит:** `test: add vitest and initial task tests`

---

## Итоговая структура проекта

```
todo/
├── .gitignore
├── .prettierrc
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── docs/
│   └── PLAN.md
└── src/
    ├── App.tsx
    ├── App.test.tsx
    ├── index.css
    ├── main.tsx
    ├── setupTests.ts
    ├── types.ts
    ├── vite-env.d.ts
    └── components/
        ├── Header.tsx
        ├── AddTaskForm.tsx
        ├── TaskList.tsx
        ├── TaskItem.tsx
        └── FilterBar.tsx
```

## Шпаргалка по командам

| Задача | Команда |
|---|---|
| Запустить dev-сервер | `npm run dev` |
| Собрать для production | `npm run build` |
| Запустить production-сборку локально | `npm run preview` |
| Проверить типы | `npx tsc --noEmit` |
| Линтер | `npm run lint` |
| Форматирование | `npm run format` |
| Тесты | `npm test` |
| Тесты в режиме наблюдения | `npm run test:watch` |

## История коммитов (итог)

После всех шагов `git log --oneline` будет выглядеть так:

```
test: add vitest and initial task tests
chore: add prettier and eslint-config-prettier
chore: fix eslint warnings
feat: add task filters (all / active / done)
feat: add inline task editing
docs: add deploy link to README
docs: add README
style: add tailwind css and responsive layout
refactor: extract Task interface to types.ts
feat: persist tasks to localStorage
feat: add toggle complete and delete task
feat: add task list with useState
feat: add Header component with today's date
chore: scaffold vite react-ts project
```
