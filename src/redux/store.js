import { configureStore } from '@reduxjs/toolkit'
import moviesReducer from './slice'

// Создаём Redux store и подключаем наш slice
export const store = configureStore({
  reducer: {
    movies: moviesReducer,
  },
})
