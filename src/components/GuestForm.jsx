import React, { useState } from 'react'

export default function GuestForm({ onAdd }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const formData = { name: name.trim(), email: email.trim() }
    console.log('[GuestForm] submit:', formData)
    if (!formData.name || !formData.email) return
    onAdd?.(formData)
    setName('')
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Guest name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Add Guest</button>
    </form>
  )
}
