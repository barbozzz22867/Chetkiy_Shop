import api from './axios'

export const checkApi = async () => {
  const response = await api.get('/health')
  return response.data
}
