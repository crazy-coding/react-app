import client from './client'

export async function getGames(params?: Record<string, any>) {
  const res = await client.get('/api/games/', { params })
  return res.data
}

export async function getGame(id: number | string) {
  const res = await client.get(`/api/games/${id}/`)
  return res.data
}

export async function createGame(payload: any) {
  const res = await client.post('/api/games/', payload)
  return res.data
}

export async function updateGame(id: number | string, payload: any) {
  const res = await client.put(`/api/games/${id}/`, payload)
  return res.data
}

export async function deleteGame(id: number | string) {
  const res = await client.delete(`/api/games/${id}/`)
  return res.data
}

export async function getGameEvents(id: number | string) {
  const res = await client.get(`/api/games/${id}/events/`)
  return res.data
}
