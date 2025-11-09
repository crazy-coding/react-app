import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getPlayer } from '../api/players'

export default function PlayerDetail() {
  const { id } = useParams()
  const { data: player, isLoading } = useQuery({ queryKey: ['player', id], queryFn: () => getPlayer(id!!), enabled: !!id })

  if (isLoading) return <div>Loading player…</div>
  if (!player) return <div>Player not found</div>

  return (
    <div>
      <h1>{player.name}</h1>
      <p><strong>Nationality:</strong> {player.nationality}</p>
      <p><strong>Position:</strong> {player.position}</p>
    </div>
  )
}
