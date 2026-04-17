import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addMovie, updateMovie } from '../redux/slice'

// ─── Форма добавления / редактирования фильма ────────────────────────────────
// Если передан `editMovie` — режим редактирования (Update)
// Если null — режим создания (Create)
const MovieForm = ({ editMovie, onClose }) => {
  const dispatch = useDispatch()

  // Поля формы в локальном стейте
  const [form, setForm] = useState({
    title: '',
    genre: '',
    year: new Date().getFullYear(),
    description: '',
  })

  const [errors, setErrors] = useState({})

  // При переключении в режим редактирования — заполняем форму данными фильма
  useEffect(() => {
    if (editMovie) {
      setForm({
        title: editMovie.title,
        genre: editMovie.genre,
        year: editMovie.year,
        description: editMovie.description,
      })
    }
  }, [editMovie])

  // Обработчик изменения поля
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  // Простая валидация
  const validate = () => {
    const newErrors = {}
    if (!form.title.trim()) newErrors.title = 'Введите название'
    if (!form.genre.trim()) newErrors.genre = 'Введите жанр'
    if (!form.year || form.year < 1888 || form.year > 2100)
      newErrors.year = 'Введите корректный год'
    if (!form.description.trim()) newErrors.description = 'Введите описание'
    return newErrors
  }

  const handleSubmit = () => {
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (editMovie) {
      // UPDATE: отправляем действие обновления
      dispatch(updateMovie({ id: editMovie.id, ...form, year: Number(form.year) }))
    } else {
      // CREATE: отправляем действие создания
      dispatch(addMovie({ ...form, year: Number(form.year) }))
    }

    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__title">
            {editMovie ? '✏️ Редактировать фильм' : '➕ Добавить фильм'}
          </h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>

        <div className="form">
          <div className="form__group">
            <label className="form__label">Название *</label>
            <input
              className={`form__input ${errors.title ? 'form__input--error' : ''}`}
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Например: The Matrix"
            />
            {errors.title && <span className="form__error">{errors.title}</span>}
          </div>

          <div className="form__row">
            <div className="form__group">
              <label className="form__label">Жанр *</label>
              <input
                className={`form__input ${errors.genre ? 'form__input--error' : ''}`}
                name="genre"
                value={form.genre}
                onChange={handleChange}
                placeholder="Sci-Fi, Drama..."
              />
              {errors.genre && <span className="form__error">{errors.genre}</span>}
            </div>

            <div className="form__group">
              <label className="form__label">Год *</label>
              <input
                className={`form__input ${errors.year ? 'form__input--error' : ''}`}
                name="year"
                type="number"
                value={form.year}
                onChange={handleChange}
                min="1888"
                max="2100"
              />
              {errors.year && <span className="form__error">{errors.year}</span>}
            </div>
          </div>

          <div className="form__group">
            <label className="form__label">Описание *</label>
            <textarea
              className={`form__input form__textarea ${errors.description ? 'form__input--error' : ''}`}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Кратко о сюжете..."
              rows={3}
            />
            {errors.description && <span className="form__error">{errors.description}</span>}
          </div>

          <div className="form__actions">
            <button className="btn btn--cancel" onClick={onClose}>Отмена</button>
            <button className="btn btn--submit" onClick={handleSubmit}>
              {editMovie ? 'Сохранить изменения' : 'Добавить фильм'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieForm
