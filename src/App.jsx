import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectFilteredMovies, setFilter } from './redux/slice'
import MovieCard from './components/MovieCard'
import MovieForm from './components/MovieForm'

// ─── Главный компонент приложения ─────────────────────────────────────────────
const App = () => {
  const dispatch = useDispatch()

  // useSelector — читаем данные из Redux store
  // selectFilteredMovies учитывает текущий фильтр (все / избранное)
  const movies = useSelector(selectFilteredMovies)
  const filter = useSelector((state) => state.movies.filter)
  const totalCount = useSelector((state) => state.movies.list.length)
  const favCount = useSelector((state) => state.movies.list.filter((m) => m.favorite).length)
  const likeCount = useSelector((state) => state.movies.list.filter((m) => m.liked).length)

  // Локальный стейт: открыта ли форма и какой фильм редактируем
  const [showForm, setShowForm] = useState(false)
  const [editMovie, setEditMovie] = useState(null)

  const handleOpenAdd = () => {
    setEditMovie(null)
    setShowForm(true)
  }

  const handleOpenEdit = (movie) => {
    setEditMovie(movie)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditMovie(null)
  }

  return (
    <div className="app">
      {/* ─── Шапка ───────────────────────────────────────────────── */}
      <header className="header">
        <div className="header__inner">
          <div className="header__brand">
            <span className="header__icon">🎬</span>
            <span className="header__title">CineLog</span>
          </div>
          <div className="header__stats">
            <span className="stat">📽️ {totalCount} фильмов</span>
            <span className="stat">⭐ {favCount} в избранном</span>
            <span className="stat">❤️ {likeCount} лайков</span>
          </div>
          <button className="btn btn--add" onClick={handleOpenAdd}>
            + Добавить фильм
          </button>
        </div>
      </header>

      {/* ─── Фильтры ─────────────────────────────────────────────── */}
      <div className="filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'filter-btn--active' : ''}`}
          onClick={() => dispatch(setFilter('all'))}
        >
          Все фильмы
        </button>
        <button
          className={`filter-btn ${filter === 'favorites' ? 'filter-btn--active' : ''}`}
          onClick={() => dispatch(setFilter('favorites'))}
        >
          ⭐ Избранное ({favCount})
        </button>
      </div>

      {/* ─── Список фильмов ──────────────────────────────────────── */}
      <main className="main">
        {movies.length === 0 ? (
          <div className="empty">
            <p className="empty__icon">🎞️</p>
            <p className="empty__text">
              {filter === 'favorites'
                ? 'Нет избранных фильмов. Добавьте звёздочку!'
                : 'Список пуст. Добавьте первый фильм!'}
            </p>
            {filter === 'all' && (
              <button className="btn btn--add" onClick={handleOpenAdd}>
                + Добавить фильм
              </button>
            )}
          </div>
        ) : (
          <div className="grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onEdit={handleOpenEdit} />
            ))}
          </div>
        )}
      </main>

      {/* ─── Модальная форма (Create / Update) ───────────────────── */}
      {showForm && (
        <MovieForm editMovie={editMovie} onClose={handleCloseForm} />
      )}
    </div>
  )
}

export default App
