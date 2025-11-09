import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import TeamForm from '../components/TeamForm'
import { createTeam } from '../api/teams'

export default function TeamNew() {
  const qc = useQueryClient()
  const navigate = useNavigate()
  const mut = useMutation({ mutationFn: createTeam, onSuccess() { qc.invalidateQueries({ queryKey: ['teams'] }); navigate('/teams') } })

  return (
    <div>
      <h1>New Team</h1>
      <TeamForm onSubmit={(v) => mut.mutate(v)} onCancel={() => navigate('/teams')} />
    </div>
  )
}
