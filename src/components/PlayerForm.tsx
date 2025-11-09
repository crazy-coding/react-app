import React, { useState } from 'react'

type Props = {
  initial?: any
  onSubmit: (v: any) => void
  onCancel?: () => void
}

export default function PlayerForm({ initial = {}, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(initial.name || '')
  const [nationality, setNationality] = useState(initial.nationality || '')
  const [position, setPosition] = useState(initial.position || '')

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit({ name, nationality, position }) }}>
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Nationality</label>
        <input className="form-control" value={nationality} onChange={(e) => setNationality(e.target.value)} />
      </div>
      <div className="mb-3">
        <label className="form-label">Position</label>
        <input className="form-control" value={position} onChange={(e) => setPosition(e.target.value)} />
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary">Save</button>
        {onCancel ? <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button> : null}
      </div>
    </form>
  )
}
