import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import AddBook from './components/AddBook'
import BookList from './components/BookList'
import BorrowReturn from './components/BorrowReturn'
import Members from './components/Members'

const initialBooks = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0-06-112008-4', totalCopies: 3, availableCopies: 2 },
  { id: 2, title: '1984', author: 'George Orwell', isbn: '978-0-452-28423-4', totalCopies: 2, availableCopies: 1 },
  { id: 3, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0-7432-7356-5', totalCopies: 4, availableCopies: 4 },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-0-14-143951-8', totalCopies: 2, availableCopies: 0 },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '978-0-316-76948-0', totalCopies: 3, availableCopies: 3 },
]

const initialMembers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', joined: '2025-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', joined: '2025-03-22' },
  { id: 3, name: 'Carol Williams', email: 'carol@example.com', joined: '2025-06-01' },
]

const initialTransactions = [
  { id: 1, bookId: 1, memberId: 1, borrowDate: '2026-05-20', returnDate: null },
  { id: 2, bookId: 2, memberId: 2, borrowDate: '2026-05-25', returnDate: null },
  { id: 3, bookId: 4, memberId: 1, borrowDate: '2026-06-01', returnDate: null },
  { id: 4, bookId: 4, memberId: 3, borrowDate: '2026-06-02', returnDate: null },
]

let nextBookId = 6
let nextMemberId = 4
let nextTransactionId = 5

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [books, setBooks] = useState(initialBooks)
  const [members, setMembers] = useState(initialMembers)
  const [transactions, setTransactions] = useState(initialTransactions)

  const addBook = (book) => {
    setBooks([...books, { ...book, id: nextBookId++ }])
  }

  const addMember = (member) => {
    setMembers([...members, { ...member, id: nextMemberId++ }])
  }

  const borrowBook = (bookId, memberId) => {
    const book = books.find(b => b.id === bookId)
    if (!book || book.availableCopies <= 0) return false
    setBooks(books.map(b =>
      b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b
    ))
    setTransactions([...transactions, {
      id: nextTransactionId++,
      bookId,
      memberId,
      borrowDate: new Date().toISOString().split('T')[0],
      returnDate: null,
    }])
    return true
  }

  const returnBook = (transactionId) => {
    const txn = transactions.find(t => t.id === transactionId)
    if (!txn || txn.returnDate) return false
    setTransactions(transactions.map(t =>
      t.id === transactionId ? { ...t, returnDate: new Date().toISOString().split('T')[0] } : t
    ))
    setBooks(books.map(b =>
      b.id === txn.bookId ? { ...b, availableCopies: b.availableCopies + 1 } : b
    ))
    return true
  }

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return <Dashboard books={books} members={members} transactions={transactions} />
      case 'add-book':
        return <AddBook onAdd={addBook} />
      case 'books':
        return <BookList books={books} />
      case 'borrow-return':
        return (
          <BorrowReturn
            books={books}
            members={members}
            transactions={transactions}
            onBorrow={borrowBook}
            onReturn={returnBook}
          />
        )
      case 'members':
        return <Members members={members} onAdd={addMember} />
      default:
        return <Dashboard books={books} members={members} transactions={transactions} />
    }
  }

  return (
    <div className="app">
      <Header page={page} onNavigate={setPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}
