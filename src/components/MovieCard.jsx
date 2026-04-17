import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  toggleLike,
  toggleFavorite,
  setRating,
  deleteMovie,
  selectAverageRating,
} from '../redux/slice'

// ─── Компонент одной карточки фильма ─────────────────────────────────────────
const MovieCard = ({ movie, onEdit }) => {
  // useDispatch — получаем функцию для отправки действий в store
  const dispatch = useDispatch()

  // Локальный стейт: показывать ли подсказку при наведении на звезду
  const [hovered, setHovered] = useState(0)

  // Считаем среднюю оценку через вспомогательную функцию
  const avgRating = selectAverageRating(movie.ratings)
  const userRating = movie.ratings[0] || 0

  return (
    <div className={`card ${movie.favorite ? 'card--favorite' : ''}`}>
      {/* Значок "избранное" в углу */}
      {movie.favorite && <span className="card__fav-badge">★ Избранное</span>}

      <div className="card__header">
        <div>
          <h2 className="card__title">{movie.title}</h2>
          <p className="card__meta">
            <span className="card__genre">{movie.genre}</span>
            <span className="card__year">{movie.year}</span>
          </p>
        </div>
      </div>

      <p className="card__description">{movie.description}</p>

      {/* ─── Блок рейтинга ─────────────────────────────────── */}
      <div className="card__rating">
        <span className="card__rating-label">Ваша оценка:</span>
        <div className="stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className={`star ${star <= (hovered || userRating) ? 'star--active' : ''}`}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              // dispatch + action creator = отправляем оценку в store
              onClick={() => dispatch(setRating({ id: movie.id, value: star }))}
              title={`Поставить ${star}`}
            >
              ★
            </button>
          ))}
        </div>
        {avgRating ? (
          <span className="card__avg">Средняя: {avgRating} / 5</span>
        ) : (
          <span className="card__avg card__avg--empty">Нет оценок</span>
        )}
      </div>

      {/* ─── Кнопки действий ───────────────────────────────── */}
      <div className="card__actions">
        {/* Like */}
        <button
          className={`btn btn--like ${movie.liked ? 'btn--active' : ''}`}
          onClick={() => dispatch(toggleLike(movie.id))}
        >
          {movie.liked ? '❤️' : '🤍'} {movie.liked ? 'Нравится' : 'Лайк'}
        </button>

        {/* Favorite */}
        <button
          className={`btn btn--fav ${movie.favorite ? 'btn--active' : ''}`}
          onClick={() => dispatch(toggleFavorite(movie.id))}
        >
          {movie.favorite ? '⭐' : '☆'} {movie.favorite ? 'В избранном' : 'В избранное'}
        </button>

        {/* Edit */}
        <button className="btn btn--edit" onClick={() => onEdit(movie)}>
          ✏️ Редактировать
        </button>

        {/* Delete */}
        <button
          className="btn btn--delete"
          onClick={() => {
            if (window.confirm(`Удалить «${movie.title}»?`)) {
              dispatch(deleteMovie(movie.id))
            }
          }}
        >
          🗑️ Удалить
        </button>
      </div>
    </div>
  )
}

export default MovieCard
