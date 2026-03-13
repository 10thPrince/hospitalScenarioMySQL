import { useState, useEffect } from 'react'
import departmentService from '../services/departmentService'

const Departments = () => {
  const [departments, setDepartments] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [formData, setFormData] = useState({ depName: '' })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchData = async () => {
    const res = await departmentService.getAll()
    setDepartments(res.data)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const openModal = (dep = null) => {
    if (dep) {
      setFormData({ depName: dep.depName || dep.DepName || dep.name || '' })
      setEditingId(dep.id || dep.DepID)
    } else {
      setFormData({ depName: '' })
      setEditingId(null)
    }
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.depName) return

    setLoading(true)
    try {
      if (editingId) {
        await departmentService.update(editingId, { depName: formData.depName })
      } else {
        await departmentService.create({ depName: formData.depName })
      }
      setModalOpen(false)
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Operation failed')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete department?')) return
    await departmentService.delete(id)
    fetchData()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Departments</h1>
        <button
          onClick={() => openModal()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-medium flex items-center gap-3 text-lg"
        >
          + New Department
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-8 py-5 text-left text-gray-500 font-medium">DepID</th>
              <th className="px-8 py-5 text-left text-gray-500 font-medium">DepName</th>
              <th className="px-8 py-5 text-right text-gray-500 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {departments.map((d) => (
              <tr key={d.id || d.DepID} className="hover:bg-blue-50 transition-colors">
                <td className="px-8 py-6 font-mono text-gray-700">{d.id || d.DepID}</td>
                <td className="px-8 py-6 font-semibold text-gray-900">{d.depName || d.DepName || d.name}</td>
                <td className="px-8 py-6 text-right space-x-6">
                  <button onClick={() => openModal(d)} className="text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                  <button onClick={() => handleDelete(d.id || d.DepID)} className="text-red-600 hover:text-red-700 font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg mx-4">
            <div className="px-10 py-8 border-b">
              <h2 className="text-3xl font-semibold">{editingId ? 'Edit Department' : 'Create Department'}</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-10">
              <input
                type="text"
                value={formData.depName}
                onChange={(e) => setFormData({ depName: e.target.value })}
                placeholder="Cardiology"
                className="w-full px-6 py-5 text-xl border border-gray-300 rounded-2xl focus:outline-none focus:border-emerald-500"
                required
              />
              <div className="flex gap-4 mt-10">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-5 text-lg border rounded-2xl">Cancel</button>
                <button type="submit" disabled={loading} className="flex-1 py-5 bg-emerald-600 text-white text-lg rounded-2xl font-medium">
                  {loading ? 'Saving...' : editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Departments