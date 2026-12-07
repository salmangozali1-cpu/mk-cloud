import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getTasks = () => api.get('/tasks')
export const createTask = (payload) => api.post('/tasks', payload)
export const updateTask = (id, payload) => api.put(`/tasks/${id}`, payload)
export const deleteTask = (id) => api.delete(`/tasks/${id}`)

export default api
