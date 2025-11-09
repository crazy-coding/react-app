import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getLeagues } from '../api/leagues'
import { getGames } from '../api/games'
import { getTopScorers } from '../api/stats'
import GoalsByTeamChart from '../components/GoalsByTeamChart'

function UpcomingGames({ leagueId }: { leagueId?: number | string }) {
  // fetch next 5 scheduled games; optionally filter by league
  const params: any = { status: 'scheduled', page_size: 5 }
  if (leagueId) params.league = leagueId
  const { data, isLoading } = useQuery({ queryKey: ['upcomingGames', leagueId], queryFn: () => getGames(params) })
  if (isLoading) return <div>Loading upcoming games...</div>
  if (!data || !data.results) return <div>No upcoming games</div>
  return (
    <ul className="list-group">
      {data.results.map((g: any) => (
        <li key={g.id} className="list-group-item">
          <div className="d-flex justify-content-between">
            <div>
              <strong>{g.home_team_name || g.home_team}</strong> vs <strong>{g.away_team_name || g.away_team}</strong>
              <div className="text-muted">{g.date}</div>
            </div>
            <div>{g.status}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}

function TopScorers({ leagueId }: { leagueId?: number | string }) {
  const params: any = { page_size: 10 }
  if (leagueId) params.league = leagueId
  const { data, isLoading } = useQuery({ queryKey: ['topscorers', leagueId], queryFn: () => getTopScorers(params) })
  if (isLoading) return <div>Loading top scorers...</div>
  if (!data || !data.results) return <div>No scorers</div>
  return (
    <ol className="list-group list-group-numbered">
      {data.results.map((p: any) => (
        <li key={p.player_id || p.id} className="list-group-item d-flex justify-content-between align-items-start">
          <div className="ms-2 me-auto">
            <div className="fw-bold">{p.player_name || p.player}</div>
            <small className="text-muted">{p.team_name || p.team}</small>
          </div>
          <span className="badge bg-primary rounded-pill">{p.goals ?? p.count ?? 0}</span>
        </li>
      ))}
    </ol>
  )
}

export default function Dashboard() {
  const [selectedLeague, setSelectedLeague] = useState<string | number | undefined>(undefined)
  const { data: leagues, isLoading: leaguesLoading } = useQuery({ queryKey: ['leagues'], queryFn: getLeagues })
  // load data for goals chart (use top scorers and aggregate by team)
  const { data: scorers } = useQuery({ queryKey: ['topscorers'], queryFn: () => getTopScorers({ page_size: 50 }) })

  // aggregate goals per team from scorers
  const teamGoals: any[] = []
  if (scorers && scorers.results) {
    const map: Record<string, number> = {}
    for (const p of scorers.results) {
      const team = p.team_name ?? p.team ?? 'Unknown'
      const goals = p.goals ?? p.count ?? p.value ?? 0
      map[team] = (map[team] || 0) + (typeof goals === 'number' ? goals : Number(goals || 0))
    }
    for (const t of Object.keys(map)) teamGoals.push({ team_name: t, goals: map[t] })
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Dashboard</h1>
        <div>
          <Link to="/leagues" className="btn btn-outline-secondary me-2">Leagues</Link>
          <Link to="/teams" className="btn btn-outline-secondary">Teams</Link>
        </div>
      </div>

      {/* Page-level toolbar / sub-navbar */}
      <div className="mb-3">
        <div className="d-flex align-items-center gap-3">
          <nav className="nav">
            <a className="nav-link active" href="#overview">Overview</a>
            <a className="nav-link" href="#standings">Standings</a>
            <a className="nav-link" href="#fixtures">Fixtures</a>
            <a className="nav-link" href="#topscorers">Top Scorers</a>
          </nav>

          <div className="ms-auto d-flex align-items-center gap-2">
            <select className="form-select form-select-sm" style={{ width: 220 }} value={selectedLeague ?? ''} onChange={(e) => setSelectedLeague(e.target.value || undefined)}>
              <option value="">All leagues</option>
              {leagues && leagues.map((l: any) => (
                <option key={l.id} value={l.id}>{l.name}</option>
              ))}
            </select>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => window.location.reload()}>Refresh</button>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4">
          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Leagues</h5>
              {leaguesLoading ? <div>Loading...</div> : (
                <ul className="list-group">
                  {leagues && leagues.slice(0, 5).map((l: any) => (
                    <li key={l.id} className="list-group-item">
                      <Link to={`/leagues/${l.id}`}>{l.name}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Upcoming Games</h5>
              <UpcomingGames />
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Top Scorers</h5>
              <TopScorers />
            </div>
          </div>

          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Overview</h5>
              <p className="text-muted">Use the left column to navigate quick links. Click a league to view standings and manage teams, players and matches.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
