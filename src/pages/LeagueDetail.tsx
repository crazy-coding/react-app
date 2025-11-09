
import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getLeague, getStandings, updateLeague, deleteLeague } from '../api/leagues'
import LeagueForm from '../components/LeagueForm'
import { useAuth } from '../context/AuthContext'

export default function LeagueDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [editing, setEditing] = useState(false)
  const auth = useAuth()

  const { data: league, isLoading } = useQuery({ queryKey: ['league', id], queryFn: () => getLeague(id!!), enabled: !!id })
  const { data: standings } = useQuery({ queryKey: ['standings', id], queryFn: () => getStandings(id!!), enabled: !!id })

  const updateMut = useMutation({
    mutationFn: (payload: any) => updateLeague(id!!, payload),
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['league', id] })
      qc.invalidateQueries({ queryKey: ['leagues'] })
      setEditing(false)
    }
  })

  const deleteMut = useMutation({
    mutationFn: () => deleteLeague(id!!),
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['leagues'] })
      navigate('/leagues')
    }
  })

  if (isLoading) return <div>Loading...</div>
  if (!league) return <div>League not found</div>

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>{league.name}</h1>
        <div>
          {auth.isAuthenticated ? (
            <>
              <button className="btn btn-outline-primary me-2" onClick={() => setEditing((s) => !s)}>
                {editing ? 'Cancel' : 'Edit'}
              </button>
              <button className="btn btn-danger" onClick={() => deleteMut.mutate()}>Delete</button>
            </>
          ) : (
            <small className="text-muted">Login to edit or delete</small>
          )}
        </div>
      </div>

      {editing && (
        <div className="card card-body mb-3">
          <LeagueForm initial={{ name: league.name, country: league.country }} onSubmit={(v) => updateMut.mutate(v)} onCancel={() => setEditing(false)} />
        </div>
      )}

      <section>
        <h3>Standings</h3>
        {standings && standings.length ? (
          <table className="table table-sm">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Team</th>
                <th>Pts</th>
                <th>W</th>
                <th>D</th>
                <th>L</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((s: any, i: number) => (
                <tr key={s.team_id || i}>
                  <td>{i + 1}</td>
                  <td>{s.team_name || s.team}</td>
                  <td>{s.points}</td>
                  <td>{s.wins}</td>
                  <td>{s.draws}</td>
                  <td>{s.losses}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-muted">No standings available.</div>
        )}
      </section>
    </div>
  )
}
