import React, { useEffect, useMemo, useState } from 'react'
import GuestForm from './components/GuestForm.jsx'
import GuestList from './components/GuestList.jsx'

function makeGuest({ name, email }) {
  return {
    id: crypto.randomUUID(),
    name,
    email,
    confirmed: false,
    rsvp: false,
  }
}

export default function App() {
  const [guests, setGuests] = useState([
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', confirmed: false, rsvp: false },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com', confirmed: true, rsvp: true },
  ])

  const summary = useMemo(() => {
    const total = guests.length
    const confirmed = guests.filter(g => g.confirmed).length
    const unconfirmed = total - confirmed
    return { total, confirmed, unconfirmed }
  }, [guests])

  useEffect(() => {
    console.log('[App] guests changed:', guests)
  }, [guests])

  function addGuest(data) {
    const next = makeGuest(data)
    // Demonstrate batching by multiple state updates (conceptual)
    setGuests(prev => [next, ...prev])
    console.log('[App] after setGuests (add) immediate read:', guests.length) // stale read on purpose
  }

  function toggleConfirm(id) {
    setGuests(prev => prev.map(g => g.id === id ? { ...g, confirmed: !g.confirmed } : g))
    console.log('[App] after setGuests (confirm) immediate read:', guests.find(g => g.id === id)?.confirmed)
  }

  function toggleRsvp(id) {
    // Toggle RSVP immutably; keep single update to avoid stale reads
    setGuests(prev => prev.map(g => (g.id === id ? { ...g, rsvp: !g.rsvp } : g)))
    console.log('[App] after setGuests (rsvp) immediate read:', guests.find(g => g.id === id)?.rsvp)
  }

  function removeGuest(id) {
    setGuests(prev => prev.filter(g => g.id !== id))
  }

  function updateGuest(id, patch) {
    setGuests(prev => prev.map(g => g.id === id ? { ...g, ...patch } : g))
  }

  return (
    <div className="container">
      <h1>Event Planner</h1>
      <p>Lab 13: Adding interactivity in React</p>

      <GuestForm onAdd={addGuest} />

      <div className="summary">
        <div>Total: {summary.total}</div>
        <div>Confirmed: {summary.confirmed}</div>
        <div>Unconfirmed: {summary.unconfirmed}</div>
      </div>

      <GuestList
        guests={guests}
        onToggleConfirm={toggleConfirm}
        onToggleRsvp={toggleRsvp}
        onRemove={removeGuest}
        onUpdate={updateGuest}
      />
    </div>
  )
}
