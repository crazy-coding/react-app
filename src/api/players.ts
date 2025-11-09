import client from './client'

export async function getPlayers(params?: Record<string, any>) {
  const res = await client.get('/api/players/', { params })
  return res.data
}

export async function getPlayer(id: number | string) {
  const res = await client.get(`/api/players/${id}/`)
  return res.data
}

export async function createPlayer(payload: any) {
  const res = await client.post('/api/players/', payload)
  return res.data
}

export async function updatePlayer(id: number | string, payload: any) {
  const res = await client.put(`/api/players/${id}/`, payload)
  return res.data
}

export async function deletePlayer(id: number | string) {
  const res = await client.delete(`/api/players/${id}/`)
  return res.data
}
