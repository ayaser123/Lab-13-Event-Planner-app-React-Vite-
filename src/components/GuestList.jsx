import React, { useState } from 'react'

export default function GuestList({ guests, onToggleConfirm, onToggleRsvp, onRemove, onUpdate }) {
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState({ name: '', email: '' })

  function startEdit(guest) {
    setEditingId(guest.id)
    setDraft({ name: guest.name, email: guest.email })
  }

  function saveEdit(id) {
    onUpdate?.(id, { name: draft.name.trim(), email: draft.email.trim() })
    setEditingId(null)
    setDraft({ name: '', email: '' })
  }

  function cancelEdit() {
    setEditingId(null)
    setDraft({ name: '', email: '' })
  }

  if (!guests || guests.length === 0) {
    return <div className="empty">No guests yet. Add some above!</div>
  }

  return (
    <div className="list">
      {guests.map((g) => (
        <div key={g.id} className={`item ${g.confirmed ? 'confirmed-row' : ''}`}>
          {editingId === g.id ? (
            <>
              <input
                className="edit-input"
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              />
              <input
                className="edit-input"
                value={draft.email}
                onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
              />
              <button className="ghost" onClick={() => saveEdit(g.id)}>Save</button>
              <button className="secondary" onClick={cancelEdit}>Cancel</button>
            </>
          ) : (
            <>
              <div>
                <strong>{g.name}</strong>
                <div style={{ fontSize: 12, color: '#6b7280' }}>{g.email}</div>
              </div>
              <div>
                <span className={`badge ${g.confirmed ? 'confirmed' : 'unconfirmed'}`}>
                  {g.confirmed ? 'Confirmed' : 'Unconfirmed'}
                </span>
                {' '}<span className="badge rsvp">RSVP: {g.rsvp ? 'Yes' : 'No'}</span>
              </div>
              <button onClick={() => onToggleConfirm?.(g.id)}>
                {g.confirmed ? 'Unconfirm' : 'Confirm'}
              </button>
              <button className="secondary" onClick={() => onToggleRsvp?.(g.id)}>
                Toggle RSVP
              </button>
              <button className="ghost" onClick={() => startEdit(g)}>Edit</button>
              <button className="danger" onClick={() => onRemove?.(g.id)}>Remove</button>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
