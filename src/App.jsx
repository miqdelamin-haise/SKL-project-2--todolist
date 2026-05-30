// ============================================================
// TodoApp.jsx — Aplikasi To Do List
// Fitur: tambah, hapus, tandai selesai, filter
// Menggunakan: useState, spread operator, filter(), map()
// ============================================================

import { useState } from 'react'
import './App.css'

// ── Data awal tugas ──
const initialTodos = [
  { id: 1, text: 'Belajar React Hooks', done: true,  createdAt: '09:00' },
  { id: 2, text: 'Mengerjakan PR Matematika', done: false, createdAt: '09:15' },
  { id: 3, text: 'Membaca buku 30 menit', done: false, createdAt: '10:00' },
  { id: 4, text: 'Latihan soal ES6', done: true,  createdAt: '10:30' },
]

const TodoApp = () => {
  // ── State ──
  const [todos, setTodos]       = useState(initialTodos)
  const [input, setInput]       = useState('')
  const [filter, setFilter]     = useState('semua') // 'semua' | 'aktif' | 'selesai'

  // ── Tambah tugas baru (spread operator) ──
  const handleAdd = () => {
    const trimmed = input.trim()
    if (!trimmed) return

    const newTodo = {
      id: Date.now(),
      text: trimmed,
      done: false,
      createdAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    }

    // Spread: buat array baru tanpa mutasi state lama
    setTodos([...todos, newTodo])
    setInput('')
  }

  // ── Tandai selesai / belum (spread + map) ──
  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  // ── Hapus tugas (filter) ──
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  // ── Hapus semua yang sudah selesai ──
  const handleClearDone = () => {
    setTodos(todos.filter((todo) => !todo.done))
  }

  // ── Submit dengan Enter ──
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  // ── Filter tampilan berdasarkan tab aktif ──
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif')   return !todo.done
    if (filter === 'selesai') return todo.done
    return true // 'semua'
  })

  // ── Hitung statistik ──
  const totalDone    = todos.filter((t) => t.done).length
  const totalPending = todos.filter((t) => !t.done).length
  const progress     = todos.length > 0 ? Math.round((totalDone / todos.length) * 100) : 0

  return (
    <div className="todo-app">
      {/* Header */}
      <div className="todo-app__header">
        <h1 className="todo-app__title">✅ To Do List</h1>
        <p className="todo-app__subtitle">Kelola tugas harianmu dengan efisien</p>
      </div>

      {/* Statistik ringkas */}
      <div className="todo-summary">
        <div className="todo-summary__item">
          <span className="todo-summary__count todo-summary__count--total">{todos.length}</span>
          <span className="todo-summary__label">Total</span>
        </div>
        <div className="todo-summary__item">
          <span className="todo-summary__count todo-summary__count--done">{totalDone}</span>
          <span className="todo-summary__label">Selesai</span>
        </div>
        <div className="todo-summary__item">
          <span className="todo-summary__count todo-summary__count--pending">{totalPending}</span>
          <span className="todo-summary__label">Pending</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="todo-progress">
        <div className="todo-progress__label">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="todo-progress__bar">
          <div className="todo-progress__fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Form input */}
      <div className="todo-form">
        <input
          className="todo-form__input"
          type="text"
          placeholder="Tambah tugas baru..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="todo-form__btn" onClick={handleAdd}>
          + Tambah
        </button>
      </div>

      {/* Filter tabs */}
      <div className="todo-filters">
        {['semua', 'aktif', 'selesai'].map((f) => (
          <button
            key={f}
            className={`todo-filter-btn ${filter === f ? 'todo-filter-btn--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'semua'   && ` (${todos.length})`}
            {f === 'aktif'   && ` (${totalPending})`}
            {f === 'selesai' && ` (${totalDone})`}
          </button>
        ))}
      </div>

      {/* Daftar tugas */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="todo-empty">
            <div className="todo-empty__icon">
              {filter === 'selesai' ? '🎉' : '📭'}
            </div>
            <p className="todo-empty__text">
              {filter === 'selesai'
                ? 'Belum ada tugas yang selesai'
                : 'Tidak ada tugas di sini'}
            </p>
          </div>
        ) : (
          // map() untuk render setiap item
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.done ? 'todo-item--done' : ''}`}
            >
              {/* Tombol centang */}
              <button
                className={`todo-item__check ${todo.done ? 'todo-item__check--done' : ''}`}
                onClick={() => handleToggle(todo.id)}
                aria-label={todo.done ? 'Tandai belum selesai' : 'Tandai selesai'}
              >
                {todo.done && '✓'}
              </button>

              {/* Teks tugas */}
              <span className={`todo-item__text ${todo.done ? 'todo-item__text--done' : ''}`}>
                {todo.text}
              </span>

              {/* Waktu dibuat */}
              <span className="todo-item__meta">{todo.createdAt}</span>

              {/* Tombol hapus */}
              <button
                className="todo-item__delete"
                onClick={() => handleDelete(todo.id)}
                aria-label="Hapus tugas"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* Tombol hapus semua yang selesai */}
      {totalDone > 0 && (
        <button className="todo-clear-btn" onClick={handleClearDone}>
          🗑 Hapus {totalDone} tugas selesai
        </button>
      )}
    </div>
  )
}

export default TodoApp
