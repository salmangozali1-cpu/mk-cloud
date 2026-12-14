import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../services/api";

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Gagal memuat tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      if (editingId) {
        await updateTask(editingId, { title, description });
        setEditingId(null);
      } else {
        await createTask({ title, description, completed: false });
      }
      setTitle("");
      setDescription("");
      await fetchTasks();
    } catch (err) {
      console.error("Gagal menyimpan task:", err);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title || "");
    setDescription(task.description || "");
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      console.error("Gagal menghapus task:", err);
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", fontFamily: "sans-serif" }}>
      {/* Top Navbar */}
      <header style={{ backgroundColor: "#0d6efd", color: "#fff", padding: "12px 24px", fontWeight: "600" }}>
        IoT Server Monitoring Dashboard
      </header>

      <div style={{ display: "flex", minHeight: "calc(100vh - 44px)" }}>
        {/* Sidebar */}
        <aside style={{ width: "210px", backgroundColor: "#212529", color: "#fff", padding: "16px 0" }}>
          <div style={{ padding: "8px 20px", fontSize: "13px", color: "#adb5bd", fontWeight: "600" }}>
            Menu
          </div>
          <div style={{ padding: "10px 20px", backgroundColor: "#343a40", fontSize: "14px" }}>
            Dashboard
          </div>
          <div style={{ padding: "10px 20px", fontSize: "14px", color: "#dee2e6" }}>
            Servers
          </div>
          <div style={{ padding: "10px 20px", fontSize: "14px", color: "#dee2e6" }}>
            Add Server
          </div>
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, padding: "24px" }}>
          <h2 style={{ marginTop: 0, marginBottom: "20px", fontSize: "24px", fontWeight: "500" }}>
            Dashboard Management Server
          </h2>

          {/* Summary Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <div style={{ background: "#fff", padding: "16px", borderRadius: "6px", borderLeft: "4px solid #0d6efd" }}>
              <div style={{ fontSize: "13px", color: "#555" }}>Total Server</div>
              <div style={{ fontSize: "28px", fontWeight: "600", marginTop: "6px" }}>{tasks.length}</div>
            </div>
            <div style={{ background: "#fff", padding: "16px", borderRadius: "6px", borderLeft: "4px solid #198754" }}>
              <div style={{ fontSize: "13px", color: "#555" }}>Running</div>
              <div style={{ fontSize: "28px", fontWeight: "600", marginTop: "6px" }}>0</div>
            </div>
            <div style={{ background: "#fff", padding: "16px", borderRadius: "6px", borderLeft: "4px solid #dc3545" }}>
              <div style={{ fontSize: "13px", color: "#555" }}>Stopped</div>
              <div style={{ fontSize: "28px", fontWeight: "600", marginTop: "6px" }}>0</div>
            </div>
            <div style={{ background: "#fff", padding: "16px", borderRadius: "6px", borderLeft: "4px solid #ffc107" }}>
              <div style={{ fontSize: "13px", color: "#555" }}>Maintenance</div>
              <div style={{ fontSize: "28px", fontWeight: "600", marginTop: "6px" }}>0</div>
            </div>
          </div>

          {/* Tambah Task Form */}
          <div style={{ background: "#fff", padding: "20px", borderRadius: "6px", marginBottom: "24px", border: "1px solid #e5e7eb" }}>
            <h3 style={{ marginTop: 0, marginBottom: "14px", fontSize: "16px" }}>
              {editingId ? "Edit Task" : "Tambah Task"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", fontSize: "13px", marginBottom: "4px" }}>Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Masukkan title task"
                  style={{ width: "100%", padding: "8px 10px", border: "1px solid #ced4da", borderRadius: "4px" }}
                />
              </div>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", fontSize: "13px", marginBottom: "4px" }}>Description</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Masukkan description task"
                  style={{ width: "100%", padding: "8px 10px", border: "1px solid #ced4da", borderRadius: "4px" }}
                />
              </div>
              <button
                type="submit"
                style={{
                  backgroundColor: "#0d6efd",
                  color: "#fff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                {editingId ? "Update" : "Save"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTitle("");
                    setDescription("");
                  }}
                  style={{
                    marginLeft: "8px",
                    backgroundColor: "#6c757d",
                    color: "#fff",
                    border: "none",
                    padding: "8px 14px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Batal
                </button>
              )}
            </form>
          </div>

          {/* Task List Table */}
          <div style={{ background: "#fff", padding: "20px", borderRadius: "6px", border: "1px solid #e5e7eb" }}>
            <h3 style={{ marginTop: 0, marginBottom: "14px", fontSize: "16px" }}>Task List</h3>
            {loading ? (
              <div style={{ textAlign: "center", padding: "16px", color: "#666" }}>Loading data...</div>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #dee2e6", textAlign: "left" }}>
                    <th style={{ padding: "10px" }}>ID</th>
                    <th style={{ padding: "10px" }}>Title</th>
                    <th style={{ padding: "10px" }}>Description</th>
                    <th style={{ padding: "10px" }}>Status</th>
                    <th style={{ padding: "10px" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ padding: "12px", textAlign: "center", color: "#777" }}>
                        Belum ada data task
                      </td>
                    </tr>
                  ) : (
                    tasks.map((task) => (
                      <tr key={task.id} style={{ borderBottom: "1px solid #edf2f7" }}>
                        <td style={{ padding: "10px" }}>{task.id}</td>
                        <td style={{ padding: "10px" }}>{task.title}</td>
                        <td style={{ padding: "10px" }}>{task.description}</td>
                        <td style={{ padding: "10px" }}>{task.completed ? "Completed" : ""}</td>
                        <td style={{ padding: "10px" }}>
                          <button
                            type="button"
                            onClick={() => handleEdit(task)}
                            style={{
                              backgroundColor: "#ffc107",
                              color: "#000",
                              border: "none",
                              padding: "5px 10px",
                              borderRadius: "4px",
                              marginRight: "6px",
                              cursor: "pointer",
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(task.id)}
                            style={{
                              backgroundColor: "#dc3545",
                              color: "#fff",
                              border: "none",
                              padding: "5px 10px",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
