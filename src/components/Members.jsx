import { useState } from 'react'

export default function Members({ members, onAdd }) {
  const [form, setForm] = useState({ name: '', email: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    onAdd({
      name: form.name.trim(),
      email: form.email.trim(),
      joined: new Date().toISOString().split('T')[0],
    })
    setForm({ name: '', email: '' })
  }

  return (
    <div>
      <div className="form-card">
        <h2>Add Member</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email address" required />
          </div>
          <button type="submit" className="btn btn-primary">Add Member</button>
        </form>
      </div>

      <h2 style={{ marginBottom: '1rem' }}>Members ({members.length})</h2>
      <div className="members-grid">
        {members.map(m => (
          <div className="member-card" key={m.id}>
            <h3>{m.name}</h3>
            <p className="email">{m.email}</p>
            <p className="joined">Joined: {m.joined}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
