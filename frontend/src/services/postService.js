import api from '../api/axios'

const postService = {
  getAll: () => api.get('/posts'),
  create: (data) => api.post('/posts', data),
  update: (id, data) => api.put(`/posts/${id}`, data),
  delete: (id) => api.delete(`/posts/${id}`),
}

export default postService