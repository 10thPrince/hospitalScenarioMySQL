import api from '../api/axios'

const departmentService = {
  getAll: () => api.get('/departments/getAll'),
  create: (data) => api.post('/departments', data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`),
}

export default departmentService