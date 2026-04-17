# 🎬 CineLog — CRUD-приложение с Redux Toolkit

Полноценное React-приложение для управления коллекцией фильмов.

## 🚀 Быстрый старт

```bash
npm install
npm run dev
```

Откройте браузер: **http://localhost:5173**

---

## 📁 Структура проекта

```
src/
├── components/
│   ├── MovieCard.jsx     # Карточка фильма (like, favorite, rating, delete, edit)
│   └── MovieForm.jsx     # Форма создания / редактирования
├── redux/
│   ├── store.js          # Redux store
│   └── slice.js          # Все actions и reducers (CRUD + like + fav + rating)
├── App.jsx               # Главный компонент, фильтры, список
├── main.jsx              # Точка входа, Provider
└── index.css             # Стили
```

---

## ⚙️ Стек технологий

| Технология        | Версия  |
|-------------------|---------|
| React             | 18      |
| Vite              | 5       |
| Redux Toolkit     | 2       |
| React-Redux       | 9       |

---

## ✅ Реализованный функционал

### CRUD
- **Create** — добавление нового фильма через форму
- **Read** — список фильмов с фильтрацией
- **Update** — редактирование данных фильма
- **Delete** — удаление с подтверждением

### Взаимодействие
- ❤️ **Like** — лайк для каждого фильма
- ⭐ **Favorite** — добавление в избранное
- ★ **Rating** — оценка от 1 до 5 звёзд
- 📊 **Средняя оценка** — отображается на карточке

### Redux
- `useDispatch` — отправка действий
- `useSelector` — чтение состояния
- Единый slice с actions: `addMovie`, `updateMovie`, `deleteMovie`, `toggleLike`, `toggleFavorite`, `setRating`, `setFilter`
