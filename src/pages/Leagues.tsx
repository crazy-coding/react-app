import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getLeagues, createLeague, League } from '../api/leagues'
import LeagueForm from '../components/LeagueForm'
import { useAuth } from '../context/AuthContext'

export default function LeaguesPage() {
  const qc = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const auth = useAuth()

  const { data, isLoading, error } = useQuery({ queryKey: ['leagues'], queryFn: getLeagues })

  const createMut = useMutation({
    mutationFn: createLeague,
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['leagues'] })
      setShowForm(false)
    }
  })

  if (isLoading) return <div>Loading leagues...</div>
  if (error) return <div>Error loading leagues</div>

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Leagues</h1>
        <div>
          {auth.isAuthenticated ? (
            <button className="btn btn-primary" onClick={() => setShowForm((s) => !s)}>
              {showForm ? 'Cancel' : 'New League'}
            </button>
          ) : (
            <small className="text-muted">Login to create leagues</small>
          )}
        </div>
      </div>

      {showForm && (
        <div className="card card-body mb-3">
          <LeagueForm
            initial={{ name: '', country: '' }}
            onSubmit={(values: League) => createMut.mutate(values)}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <div className="list-group">
        {data && data.map((l: any) => (
          <Link key={l.id} to={`/leagues/${l.id}`} className="list-group-item list-group-item-action">
            <div className="d-flex w-100 justify-content-between">
              <h5 className="mb-1">{l.name}</h5>
              <small className="text-muted">{l.country}</small>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
