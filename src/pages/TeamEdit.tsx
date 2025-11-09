import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import TeamForm from '../components/TeamForm'
import { getTeam, updateTeam } from '../api/teams'

export default function TeamEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const { data: team, isLoading } = useQuery({ queryKey: ['team', id], queryFn: () => getTeam(id!!), enabled: !!id })
  const mut = useMutation({ mutationFn: (v: any) => updateTeam(id!!, v), onSuccess() { qc.invalidateQueries({ queryKey: ['team', id] }); qc.invalidateQueries({ queryKey: ['teams'] }); navigate(`/teams/${id}`) } })

  if (isLoading) return <div>Loading…</div>
  if (!team) return <div>Not found</div>

  return (
    <div>
      <h1>Edit Team</h1>
      <TeamForm initial={team} onSubmit={(v) => mut.mutate(v)} onCancel={() => navigate(`/teams/${id}`)} />
    </div>
  )
}
