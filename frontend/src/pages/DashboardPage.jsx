import { useEffect, useState } from 'react'
import { getTasks } from '../services/api'

export default function DashboardPage() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getTasks()
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data?.data || []
        setTasks(list)
      })
      .catch(() => setError('Gagal mengambil data dari backend (/tasks). Pastikan server port 3000 aktif.'))
      .finally(() => setLoading(false))
  }, [])

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => Boolean(t.completed)).length
  const pendingTasks = totalTasks - completedTasks

  if (loading) return <div className="alert alert-info">Memuat data dashboard...</div>

  return (
    <div>
      <h2 className="mb-4">IoT Server Monitoring Dashboard</h2>
      {error && <div className="alert alert-warning">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card text-bg-primary">
            <div className="card-body">
              <h6 className="card-title">Total Item / Task</h6>
              <p className="card-text fs-3 fw-bold">{totalTasks}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-bg-success">
            <div className="card-body">
              <h6 className="card-title">Selesai (Completed)</h6>
              <p className="card-text fs-3 fw-bold">{completedTasks}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-bg-secondary">
            <div className="card-body">
              <h6 className="card-title">Aktif / Pending</h6>
              <p className="card-text fs-3 fw-bold">{pendingTasks}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  Belum ada data task.
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.id}</td>
                  <td>{task.title}</td>
                  <td>{task.description || '-'}</td>
                  <td>
                    <span className={`badge ${task.completed ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
