import { useState, useEffect } from 'react'
import postService from '../services/postService'
import departmentService from '../services/departmentService'

const Posts = () => {
  const [posts, setPosts] = useState([])
  const [departments, setDepartments] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [formData, setFormData] = useState({ postTitle: '', departmentId: '' })
  const [editingId, setEditingId] = useState(null)

  const fetchAll = async () => {
    const [pRes, dRes] = await Promise.all([
      postService.getAll(),
      departmentService.getAll()
    ])
    setPosts(pRes.data)
    setDepartments(dRes.data)
  }

  useEffect(() => {
    fetchAll()
  }, [])

  const getDepName = (depId) => {
    const dep = departments.find(d => (d.id || d.DepID) === depId)
    return dep ? (dep.depName || dep.DepName || dep.name) : '—'
  }

  const openModal = (post = null) => {
    if (post) {
      setFormData({
        postTitle: post.postTitle || post.PostTitle || '',
        departmentId: post.departmentId || post.DepartmentID || ''
      })
      setEditingId(post.id || post.PostID)
    } else {
      setFormData({ postTitle: '', departmentId: '' })
      setEditingId(null)
    }
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      postTitle: formData.postTitle,
      departmentId: Number(formData.departmentId)
    }

    if (editingId) {
      await postService.update(editingId, payload)
    } else {
      await postService.create(payload)
    }
    setModalOpen(false)
    fetchAll()
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this job post?')) {
      await postService.delete(id)
      fetchAll()
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Job Posts</h1>
        <button
          onClick={() => openModal()}
          className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-2xl font-medium flex items-center gap-3"
        >
          + New Job Post
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-8 py-5 text-left">PostID</th>
              <th className="px-8 py-5 text-left">PostTitle</th>
              <th className="px-8 py-5 text-left">Department</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {posts.map((p) => (
              <tr key={p.id || p.PostID} className="hover:bg-violet-50">
                <td className="px-8 py-6 font-mono">{p.id || p.PostID}</td>
                <td className="px-8 py-6 font-medium">{p.postTitle || p.PostTitle}</td>
                <td className="px-8 py-6 text-gray-700">{getDepName(p.departmentId || p.DepartmentID)}</td>
                <td className="px-8 py-6 text-right space-x-6">
                  <button onClick={() => openModal(p)} className="text-violet-600">Edit</button>
                  <button onClick={() => handleDelete(p.id || p.PostID)} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg mx-4 p-10">
            <h2 className="text-3xl font-semibold mb-8">{editingId ? 'Edit Job Post' : 'New Job Post'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium mb-3">Job Title</label>
                  <input
                    type="text"
                    value={formData.postTitle}
                    onChange={(e) => setFormData({ ...formData, postTitle: e.target.value })}
                    className="w-full px-6 py-5 rounded-2xl border focus:border-violet-500 text-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Department</label>
                  <select
                    value={formData.departmentId}
                    onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                    className="w-full px-6 py-5 rounded-2xl border focus:border-violet-500 text-lg"
                    required
                  >
                    <option value="">Select department</option>
                    {departments.map((d) => (
                      <option key={d.id || d.DepID} value={d.id || d.DepID}>
                        {d.depName || d.DepName || d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-12">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-5 border rounded-2xl text-lg">Cancel</button>
                <button type="submit" className="flex-1 py-5 bg-violet-600 text-white text-lg rounded-2xl font-medium">
                  {editingId ? 'Update Post' : 'Create Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Posts