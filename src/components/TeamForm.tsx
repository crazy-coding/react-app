import React, { useState } from 'react'

type Props = {
  initial?: any
  onSubmit: (v: any) => void
  onCancel?: () => void
}

export default function TeamForm({ initial = {}, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(initial.name || '')
  const [country, setCountry] = useState(initial.country || '')
  const [founded, setFounded] = useState(initial.founded_date || '')

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit({ name, country, founded_date: founded }) }}>
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Country</label>
        <input className="form-control" value={country} onChange={(e) => setCountry(e.target.value)} />
      </div>
      <div className="mb-3">
        <label className="form-label">Founded date</label>
        <input className="form-control" value={founded} onChange={(e) => setFounded(e.target.value)} />
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary">Save</button>
        {onCancel ? <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button> : null}
      </div>
    </form>
  )
}
