import { createSlice } from '@reduxjs/toolkit'

// ─── Начальные данные (чтобы приложение было не пустым при первом запуске) ───
const initialMovies = [
  {
    id: 1,
    title: 'Inception',
    genre: 'Sci-Fi',
    year: 2010,
    description: 'Вор проникает в сны людей, чтобы похищать секреты.',
    liked: false,
    favorite: false,
    ratings: [], // массив оценок от пользователей
  },
  {
    id: 2,
    title: 'The Dark Knight',
    genre: 'Action',
    year: 2008,
    description: 'Бэтмен противостоит Джокеру в борьбе за душу Готэма.',
    liked: false,
    favorite: false,
    ratings: [],
  },
  {
    id: 3,
    title: 'Interstellar',
    genre: 'Sci-Fi',
    year: 2014,
    description: 'Команда астронавтов путешествует через червоточину в поисках нового дома.',
    liked: false,
    favorite: false,
    ratings: [],
  },
]

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    list: initialMovies,
    nextId: 4, // автоинкремент ID
    filter: 'all', // 'all' | 'favorites'
  },
  reducers: {
    // ─── CREATE: добавить новый фильм ───────────────────────────────────────
    addMovie: (state, action) => {
      const newMovie = {
        id: state.nextId,
        title: action.payload.title,
        genre: action.payload.genre,
        year: action.payload.year,
        description: action.payload.description,
        liked: false,
        favorite: false,
        ratings: [],
      }
      state.list.push(newMovie)
      state.nextId += 1
    },

    // ─── UPDATE: обновить данные фильма ────────────────────────────────────
    updateMovie: (state, action) => {
      const { id, title, genre, year, description } = action.payload
      const movie = state.list.find((m) => m.id === id)
      if (movie) {
        movie.title = title
        movie.genre = genre
        movie.year = year
        movie.description = description
      }
    },

    // ─── DELETE: удалить фильм по id ───────────────────────────────────────
    deleteMovie: (state, action) => {
      state.list = state.list.filter((m) => m.id !== action.payload)
    },

    // ─── LIKE: переключить лайк ────────────────────────────────────────────
    toggleLike: (state, action) => {
      const movie = state.list.find((m) => m.id === action.payload)
      if (movie) movie.liked = !movie.liked
    },

    // ─── FAVORITE: переключить избранное ──────────────────────────────────
    toggleFavorite: (state, action) => {
      const movie = state.list.find((m) => m.id === action.payload)
      if (movie) movie.favorite = !movie.favorite
    },

    // ─── RATING: добавить или обновить оценку (1-5) ────────────────────────
    // Каждый пользователь может поставить только одну оценку (здесь один
    // анонимный пользователь — храним как одну запись per movie, можно
    // расширить до multi-user при необходимости)
    setRating: (state, action) => {
      const { id, value } = action.payload
      const movie = state.list.find((m) => m.id === id)
      if (movie) {
        // Если оценка уже стоит — обновляем первую (single-user режим)
        if (movie.ratings.length > 0) {
          movie.ratings[0] = value
        } else {
          movie.ratings.push(value)
        }
      }
    },

    // ─── FILTER: показать всё или только избранное ────────────────────────
    setFilter: (state, action) => {
      state.filter = action.payload
    },
  },
})

export const {
  addMovie,
  updateMovie,
  deleteMovie,
  toggleLike,
  toggleFavorite,
  setRating,
  setFilter,
} = moviesSlice.actions

export default moviesSlice.reducer

// ─── Selectors (вспомогательные функции для useSelector) ──────────────────

// Возвращает список с учётом текущего фильтра
export const selectFilteredMovies = (state) => {
  const { list, filter } = state.movies
  if (filter === 'favorites') return list.filter((m) => m.favorite)
  return list
}

// Считает среднюю оценку для одного фильма
export const selectAverageRating = (ratings) => {
  if (!ratings || ratings.length === 0) return null
  const sum = ratings.reduce((acc, r) => acc + r, 0)
  return (sum / ratings.length).toFixed(1)
}
