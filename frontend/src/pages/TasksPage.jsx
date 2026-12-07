import { useEffect, useState } from 'react'
import { getTasks, createTask, updateTask, deleteTask } from '../services/api'

export default function TasksPage() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const loadTasks = async () => {
    try {
      const res = await getTasks()
      const list = Array.isArray(res.data) ? res.data : res.data?.data || []
      setTasks(list)
      setError('')
    } catch {
      setError('Gagal memuat daftar task dari /tasks.')
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return
    try {
      await createTask({ title: title.trim(), description: description.trim() || null })
      setTitle('')
      setDescription('')
      await loadTasks()
    } catch {
      setError('Gagal menambah data task.')
    }
  }

  const handleToggle = async (task) => {
    try {
      await updateTask(task.id, { completed: !task.completed })
      await loadTasks()
    } catch {
      setError('Gagal memperbarui status task.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteTask(id)
      await loadTasks()
    } catch {
      setError('Gagal menghapus task.')
    }
  }

  return (
    <div>
      <h2 className="mb-3">Kelola Data (/tasks)</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="card card-body mb-4">
        <div className="row g-2">
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Judul / Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Deskripsi (opsional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="col-md-2 d-grid">
            <button type="submit" className="btn btn-primary">
              Tambah
            </button>
          </div>
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Completed</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.description || '-'}</td>
                <td>{task.completed ? 'Ya' : 'Tidak'}</td>
                <td className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-success"
                    onClick={() => handleToggle(task)}
                  >
                    Toggle
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(task.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
