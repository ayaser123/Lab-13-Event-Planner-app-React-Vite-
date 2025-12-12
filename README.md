# CS-343 Web Engineering — Lab 13: Adding interactivity in React

This lab implements the Event Planner app described in the assignment. It demonstrates handling events, `useState`, props callbacks, immutable updates, batching behavior, arrays operations, and UX touches.

## Features
- Add guests (name + email)
- Confirm / Unconfirm
- RSVP toggle with immutable updates
- Live summary (total, confirmed, unconfirmed)
- Remove guest
- Edit guest info (name/email)
- Conditional rendering and simple styling for confirmed rows

## Project Structure
- `index.html` — App entry
- `src/main.jsx` — React entry point
- `src/App.jsx` — Parent state and summary
- `src/components/GuestForm.jsx` — Controlled inputs; `useState`; submit logs
- `src/components/GuestList.jsx` — List rendering; actions: Confirm/RSVP/Edit/Remove
- `src/styles.css` — Basic styles

## Concepts Mapped to Requirements
- Hour 1
  - User events: `onChange`, `onClick`, `onSubmit`
  - State: `useState` in `GuestForm` and `App`
  - Props callbacks: `onAdd`, `onToggleConfirm`, `onToggleRsvp`, `onRemove`, `onUpdate`
- Hour 2
  - RSVP field (`rsvp: boolean`) per guest
  - Immutably update objects via spread `{ ...g, rsvp: !g.rsvp }`
  - Batching demo: multiple `setGuests` calls in `toggleRsvp`; immediate console logs show stale reads; `useEffect` reacts to changes
- Hour 3
  - Remove via `filter`
  - Edit mode with local draft state and immutable array update
  - Conditional rendering when list empty; style confirmed guests differently

## Run Instructions (Windows PowerShell)

1. Install dependencies:

```powershell
npm install
```

2. Start dev server:

```powershell
npm run dev
```

3. Open the local URL printed by Vite (typically http://localhost:5173).

4. Optional: build and preview production:

```powershell
npm run build
npm run preview
```

## Notes
- Batching: React may batch multiple state updates in event handlers; immediate reads after `setState` show the previous value (demonstrated via `console.log`). Use `useEffect` to respond to updates.
- IDs: New guests use `crypto.randomUUID()`; supported in modern browsers.
