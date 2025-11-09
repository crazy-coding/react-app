import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getGame, getGameEvents } from '../api/games'

export default function GameDetail() {
  const { id } = useParams()
  const { data: game, isLoading } = useQuery({ queryKey: ['game', id], queryFn: () => getGame(id!!), enabled: !!id })
  const { data: events } = useQuery({ queryKey: ['gameEvents', id], queryFn: () => getGameEvents(id!!), enabled: !!id })

  if (isLoading) return <div>Loading game…</div>
  if (!game) return <div>Game not found</div>

  return (
    <div>
      <h1>{game.home_team_name || game.home_team} vs {game.away_team_name || game.away_team}</h1>
      <p><strong>Date:</strong> {game.date}</p>
      <p><strong>Score:</strong> {game.home_score ?? '-'} - {game.away_score ?? '-'}</p>

      <h4>Events</h4>
      {events && events.length ? (
        <ul className="list-group">
          {events.map((e: any) => (
            <li key={e.id} className="list-group-item">
              <strong>{e.minute}'</strong> — {e.type} — {e.player_name || e.player}
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-muted">No events</div>
      )}
    </div>
  )
}
