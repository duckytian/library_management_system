import { useState } from 'react'

export default function AddBook({ onAdd }) {
  const [form, setForm] = useState({ title: '', author: '', isbn: '', totalCopies: 1 })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.author.trim()) return
    onAdd({
      title: form.title.trim(),
      author: form.author.trim(),
      isbn: form.isbn.trim() || 'N/A',
      totalCopies: Number(form.totalCopies),
      availableCopies: Number(form.totalCopies),
    })
    setForm({ title: '', author: '', isbn: '', totalCopies: 1 })
  }

  return (
    <div className="form-card">
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} placeholder="Book title" required />
        </div>
        <div className="form-group">
          <label>Author</label>
          <input name="author" value={form.author} onChange={handleChange} placeholder="Author name" required />
        </div>
        <div className="form-group">
          <label>ISBN</label>
          <input name="isbn" value={form.isbn} onChange={handleChange} placeholder="ISBN (optional)" />
        </div>
        <div className="form-group">
          <label>Total Copies</label>
          <input name="totalCopies" type="number" min="1" value={form.totalCopies} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary">Add Book</button>
      </form>
    </div>
  )
}
