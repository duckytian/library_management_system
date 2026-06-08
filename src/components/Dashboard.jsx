export default function Dashboard({ books, members, transactions }) {
  const totalCopies = books.reduce((sum, b) => sum + b.totalCopies, 0)
  const availableCopies = books.reduce((sum, b) => sum + b.availableCopies, 0)
  const borrowedCopies = totalCopies - availableCopies
  const activeLoans = transactions.filter(t => !t.returnDate).length
  const completedLoans = transactions.filter(t => t.returnDate).length
  const returnRate = transactions.length > 0
    ? Math.round((completedLoans / transactions.length) * 100)
    : 0
  const utilization = totalCopies > 0
    ? Math.round((borrowedCopies / totalCopies) * 100)
    : 0

  const lowStock = books.filter(b => b.availableCopies <= 1)

  const recentTransactions = [...transactions]
    .sort((a, b) => (b.id - a.id))
    .slice(0, 5)

  const getTitle = (id) => books.find(b => b.id === id)?.title || 'Unknown'
  const getMember = (id) => members.find(m => m.id === id)?.name || 'Unknown'

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Titles</h3>
          <p>{books.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Copies</h3>
          <p>{totalCopies}</p>
        </div>
        <div className="stat-card">
          <h3>Available</h3>
          <p>{availableCopies}</p>
        </div>
        <div className="stat-card">
          <h3>Borrowed</h3>
          <p>{borrowedCopies}</p>
        </div>
        <div className="stat-card">
          <h3>Members</h3>
          <p>{members.length}</p>
        </div>
        <div className="stat-card">
          <h3>Return Rate</h3>
          <p>{returnRate}%</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dash-section">
          <div className="dash-section-header">
            <h3>Utilization</h3>
            <span className="util-value">{utilization}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${utilization}%` }} />
          </div>
          <p className="progress-label">
            {borrowedCopies} of {totalCopies} copies currently borrowed
          </p>
        </div>

        <div className="dash-section">
          <h3>Recent Activity</h3>
          {recentTransactions.length === 0 ? (
            <p className="empty-text">No transactions yet.</p>
          ) : (
            <ul className="activity-list">
              {recentTransactions.map(t => (
                <li key={t.id}>
                  <span className="activity-dot" data-returned={!!t.returnDate} />
                  <div>
                    <strong>{getTitle(t.bookId)}</strong>
                    <span className="activity-meta">
                      {t.returnDate ? 'Returned by' : 'Borrowed by'} {getMember(t.memberId)}
                      {' · '}{t.returnDate || t.borrowDate}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="dash-section">
          <h3>Low Stock Alerts</h3>
          {lowStock.length === 0 ? (
            <p className="empty-text">All books are well-stocked.</p>
          ) : (
            <ul className="stock-list">
              {lowStock.map(b => (
                <li key={b.id}>
                  <span>{b.title}</span>
                  <span className={`badge ${b.availableCopies === 0 ? 'badge-borrowed' : 'badge-available'}`}>
                    {b.availableCopies} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
