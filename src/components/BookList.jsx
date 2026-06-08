import { useState } from 'react'

export default function BookList({ books }) {
  const [search, setSearch] = useState('')

  const filtered = books.filter(b =>
    !search.trim() ||
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    b.isbn.includes(search)
  )

  return (
    <div>
      <div className="section-header">
        <h2>Books ({filtered.length})</h2>
        <div className="search-bar">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title, author, or ISBN..."
          />
        </div>
      </div>
      <div className="book-grid">
        {filtered.map(b => (
          <div className="book-card" key={b.id}>
            <h3>{b.title}</h3>
            <p className="author">{b.author}</p>
            <p className="meta">
              <span>ISBN: {b.isbn}</span>
              <span className={b.availableCopies > 0 ? 'badge badge-available' : 'badge badge-borrowed'}>
                {b.availableCopies} / {b.totalCopies} available
              </span>
            </p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ gridColumn: '1 / -1', color: '#888', padding: '2rem', textAlign: 'center' }}>
            No books found.
          </p>
        )}
      </div>
    </div>
  )
}
