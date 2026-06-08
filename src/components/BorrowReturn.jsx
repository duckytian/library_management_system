import { useState } from 'react'

export default function BorrowReturn({ books, members, transactions, onBorrow, onReturn }) {
  const [borrowBookId, setBorrowBookId] = useState('')
  const [borrowMemberId, setBorrowMemberId] = useState('')
  const [msg, setMsg] = useState('')

  const availableBooks = books.filter(b => b.availableCopies > 0)

  const handleBorrow = (e) => {
    e.preventDefault()
    if (!borrowBookId || !borrowMemberId) return
    const success = onBorrow(Number(borrowBookId), Number(borrowMemberId))
    setMsg(success ? 'Book borrowed successfully.' : 'Cannot borrow (no copies available).')
    if (success) {
      setBorrowBookId('')
      setBorrowMemberId('')
    }
  }

  const getMemberName = (id) => members.find(m => m.id === id)?.name || 'Unknown'
  const getBookTitle = (id) => books.find(b => b.id === id)?.title || 'Unknown'

  const activeLoans = transactions.filter(t => !t.returnDate)

  const handleReturn = (id) => {
    const success = onReturn(id)
    setMsg(success ? 'Book returned successfully.' : 'Cannot return this book.')
  }

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Borrow &amp; Return Books</h2>

      {msg && (
        <p style={{
          padding: '0.8rem', borderRadius: 6, marginBottom: '1rem',
          background: msg.includes('success') ? '#d4edda' : '#f8d7da',
          color: msg.includes('success') ? '#155724' : '#721c24',
        }}>
          {msg}
        </p>
      )}

      <div className="borrow-layout">
        <div className="borrow-section">
          <h3>Borrow a Book</h3>
          <form onSubmit={handleBorrow}>
            <div className="form-group">
              <label>Book</label>
              <select value={borrowBookId} onChange={e => setBorrowBookId(e.target.value)} required>
                <option value="">-- Select Book --</option>
                {availableBooks.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.title} ({b.availableCopies} available)
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Member</label>
              <select value={borrowMemberId} onChange={e => setBorrowMemberId(e.target.value)} required>
                <option value="">-- Select Member --</option>
                {members.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-success">Borrow</button>
          </form>
        </div>

        <div className="borrow-section">
          <h3>Return a Book</h3>
          {activeLoans.length === 0 ? (
            <p style={{ color: '#888' }}>No active loans.</p>
          ) : (
            <ul style={{ listStyle: 'none' }}>
              {activeLoans.map(t => (
                <li key={t.id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.6rem 0', borderBottom: '1px solid #eee',
                }}>
                  <div>
                    <strong>{getBookTitle(t.bookId)}</strong>
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#666' }}>
                      Borrowed by {getMemberName(t.memberId)} on {t.borrowDate}
                    </span>
                  </div>
                  <button className="btn btn-sm btn-primary" onClick={() => handleReturn(t.id)}>
                    Return
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
