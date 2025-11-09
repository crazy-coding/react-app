import React, { useState } from 'react'

type Props = {
  initial?: any
  onSubmit: (v: any) => void
  onCancel?: () => void
}

export default function GameForm({ initial = {}, onSubmit, onCancel }: Props) {
  const [date, setDate] = useState(initial.date || '')
  const [home, setHome] = useState(initial.home_team || '')
  const [away, setAway] = useState(initial.away_team || '')

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit({ date, home_team: home, away_team: away }) }}>
      <div className="mb-3">
        <label className="form-label">Date</label>
        <input className="form-control" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Home Team ID</label>
        <input className="form-control" value={home} onChange={(e) => setHome(e.target.value)} />
      </div>
      <div className="mb-3">
        <label className="form-label">Away Team ID</label>
        <input className="form-control" value={away} onChange={(e) => setAway(e.target.value)} />
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary">Save</button>
        {onCancel ? <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button> : null}
      </div>
    </form>
  )
}
