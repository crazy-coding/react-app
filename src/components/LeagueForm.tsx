import React, { useState } from 'react'

type Props = {
  initial: { name: string; country?: string }
  onSubmit: (values: { name: string; country?: string }) => void
  onCancel?: () => void
}

export default function LeagueForm({ initial, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(initial.name)
  const [country, setCountry] = useState(initial.country || '')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit({ name: name.trim(), country: country.trim() || undefined })
      }}
    >
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Country</label>
        <input className="form-control" value={country} onChange={(e) => setCountry(e.target.value)} />
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary" type="submit">Save</button>
        {onCancel ? <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button> : null}
      </div>
    </form>
  )
}
