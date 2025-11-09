import client from './client'

export type League = {
  id?: number
  name: string
  country?: string
  founded_date?: string
}

export async function getLeagues() {
  const res = await client.get('/api/leagues/')
  return res.data
}

export async function getLeague(id: number | string) {
  const res = await client.get(`/api/leagues/${id}/`)
  return res.data
}

export async function createLeague(payload: League) {
  const res = await client.post('/api/leagues/', payload)
  return res.data
}

export async function updateLeague(id: number | string, payload: Partial<League>) {
  const res = await client.put(`/api/leagues/${id}/`, payload)
  return res.data
}

export async function deleteLeague(id: number | string) {
  const res = await client.delete(`/api/leagues/${id}/`)
  return res.data
}

export async function getStandings(leagueId: number | string) {
  const res = await client.get(`/api/leagues/${leagueId}/standings/`)
  return res.data
}
