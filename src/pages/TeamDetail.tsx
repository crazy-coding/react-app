import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTeam, updateTeam, deleteTeam } from '../api/teams'
import { useAuth } from '../context/AuthContext'

export default function TeamDetail() {
  const { id } = useParams()
  const qc = useQueryClient()
  const navigate = useNavigate()
  const auth = useAuth()
  const [editing, setEditing] = useState(false)

  const { data: team, isLoading } = useQuery({ queryKey: ['team', id], queryFn: () => getTeam(id!!), enabled: !!id })

  const updateMut = useMutation({
    mutationFn: (payload: any) => updateTeam(id!!, payload),
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['team', id] })
      qc.invalidateQueries({ queryKey: ['teams'] })
      setEditing(false)
    }
  })

  const deleteMut = useMutation({
    mutationFn: () => deleteTeam(id!!),
    onSuccess() {
      qc.invalidateQueries({ queryKey: ['teams'] })
      navigate('/teams')
    }
  })

  if (isLoading) return <div>Loading team…</div>
  if (!team) return <div>Team not found</div>

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>{team.name}</h1>
        <div>
          {auth.isAuthenticated && (auth.user as any)?.is_staff ? (
            <>
              <button className="btn btn-outline-primary me-2" onClick={() => setEditing((s) => !s)}>{editing ? 'Cancel' : 'Edit'}</button>
              <button className="btn btn-danger" onClick={() => deleteMut.mutate()}>Delete</button>
            </>
          ) : null}
        </div>
      </div>

      <div>
        <p><strong>Country:</strong> {team.country}</p>
        <p><strong>Founded:</strong> {team.founded_date}</p>
      </div>
    </div>
  )
}
