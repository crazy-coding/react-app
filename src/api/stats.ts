import client from './client'

export async function getTopScorers(params?: Record<string, any>) {
  const res = await client.get('/api/stats/topscorers/', { params })
  return res.data
}

export async function getTopAssists(params?: Record<string, any>) {
  const res = await client.get('/api/stats/assists/', { params })
  return res.data
}

export async function getCards(params?: Record<string, any>) {
  const res = await client.get('/api/stats/cards/', { params })
  return res.data
}

export async function getForm(params?: Record<string, any>) {
  const res = await client.get('/api/stats/form/', { params })
  return res.data
}
