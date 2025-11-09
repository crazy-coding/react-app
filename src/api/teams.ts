import client from './client'

export async function getTeams(params?: Record<string, any>) {
  const res = await client.get('/api/teams/', { params })
  return res.data
}

export async function getTeam(id: number | string) {
  const res = await client.get(`/api/teams/${id}/`)
  return res.data
}

export async function createTeam(payload: any) {
  const res = await client.post('/api/teams/', payload)
  return res.data
}

export async function updateTeam(id: number | string, payload: any) {
  const res = await client.put(`/api/teams/${id}/`, payload)
  return res.data
}

export async function deleteTeam(id: number | string) {
  const res = await client.delete(`/api/teams/${id}/`)
  return res.data
}
