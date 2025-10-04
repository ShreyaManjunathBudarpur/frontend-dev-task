import React, { useEffect, useState } from "react";
import API from "../services/api";
import TaskModal from "../components/TaskModal";
import { FaTasks, FaCheckCircle, FaClock, FaMoon, FaSun } from "react-icons/fa";
import "./Dashboard.css";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  // Dark Mode persistence
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Load profile
  const loadProfile = async () => {
    try {
      const res = await API.get("/users/me");
      setProfile(res.data);
    } catch {
      setProfile({ name: "Demo User", email: "demo@example.com" });
    }
  };

  // Load tasks
  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch {
      setTasks([
        { _id: 1, title: "Demo Task 1", status: "todo", tags: ["frontend"] },
        { _id: 2, title: "Demo Task 2", status: "in-progress", tags: ["backend"] },
        { _id: 3, title: "Demo Task 3", status: "done", tags: ["testing"] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    loadTasks();
  }, []);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Filter/Search
  const filteredTasks = tasks.filter((task) => {
    return (
      task.title.toLowerCase().includes(search.toLowerCase()) &&
      (statusFilter ? task.status === statusFilter : true)
    );
  });

  // Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const pendingTasks = tasks.filter((t) => t.status !== "done").length;

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // Save Task (add/edit)
  const handleSaveTask = (task) => {
    if (task._id) {
      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? { ...t, ...task } : t))
      );
    } else {
      const newTask = { _id: Date.now(), ...task };
      setTasks((prev) => [...prev, newTask]);
    }
    setModalOpen(false);
    setEditing(null);
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  // Toggle Task
  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t._id === id
          ? {
              ...t,
              status:
                t.status === "todo"
                  ? "in-progress"
                  : t.status === "in-progress"
                  ? "done"
                  : "todo",
            }
          : t
      )
    );
  };

  return (
    <div className="container-fluid dashboard-wrapper">
      <div className="row">
        {/* Sidebar */}
        <div className={`col-md-3 col-lg-2 sidebar p-3 ${darkMode ? "sidebar-dark" : "sidebar-light"}`}>
          <h4 className="fw-bold mb-4">MyTasks</h4>
          <div className={`card shadow-sm mb-3 ${darkMode ? "card-dark" : ""}`}>
            <div className="card-body p-3">
              {profile ? (
                <>
                  <h6 className="mb-0">{profile.name}</h6>
                  <small className="text-muted">{profile.email}</small>
                </>
              ) : (
                <p>Guest</p>
              )}
            </div>
          </div>
          <button
            className={`btn w-100 mb-2 ${darkMode ? "btn-light text-dark" : "btn-dark"}`}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun className="me-2" /> : <FaMoon className="me-2" />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <button className="btn btn-outline-danger w-100" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10 p-4 main-content">
          <h2 className="mb-4">Dashboard</h2>

          {/* Stats */}
          <div className="row mb-4">
            <div className="col-md-4">
              <div className={`card shadow-sm p-3 text-center ${darkMode ? "card-dark" : ""}`}>
                <FaTasks size={30} className="text-primary mb-2" />
                <h5>{totalTasks}</h5>
                <p className="text-muted">Total Tasks</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className={`card shadow-sm p-3 text-center ${darkMode ? "card-dark" : ""}`}>
                <FaCheckCircle size={30} className="text-success mb-2" />
                <h5>{completedTasks}</h5>
                <p className="text-muted">Completed</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className={`card shadow-sm p-3 text-center ${darkMode ? "card-dark" : ""}`}>
                <FaClock size={30} className="text-warning mb-2" />
                <h5>{pendingTasks}</h5>
                <p className="text-muted">Pending</p>
              </div>
            </div>
          </div>

          {/* Search + Filter + Add */}
          <div className={`card shadow-sm p-3 mb-3 ${darkMode ? "card-dark" : ""}`}>
            <div className="row g-2 align-items-center">
              <div className="col-md-4">
                <input
                  className={`form-control ${darkMode ? "form-dark" : ""}`}
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <select
                  className={`form-select ${darkMode ? "form-dark" : ""}`}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All statuses</option>
                  <option value="todo">To do</option>
                  <option value="in-progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div className="col-md-5 text-end">
                <button
                  className="btn btn-success"
                  onClick={() => {
                    setModalOpen(true);
                    setEditing(null);
                  }}
                >
                  + Add Task
                </button>
              </div>
            </div>
          </div>

          {/* Tasks Table */}
          <div className={`card shadow-sm p-3 ${darkMode ? "card-dark" : ""}`}>
            <h5>Your Tasks</h5>
            {loading ? (
              <div className="text-center py-5">Loading...</div>
            ) : (
              <table className={`table table-hover align-middle ${darkMode ? "table-dark" : ""}`}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Tags</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.length ? (
                    filteredTasks.map((task, idx) => (
                      <tr key={task._id}>
                        <td>{idx + 1}</td>
                        <td>{task.title}</td>
                        <td>
                          <span
                            className={`badge ${
                              task.status === "done"
                                ? "bg-success"
                                : task.status === "in-progress"
                                ? "bg-info text-dark"
                                : "bg-warning text-dark"
                            }`}
                          >
                            {task.status}
                          </span>
                        </td>
                        <td>
                          {task.tags?.map((tag, i) => (
                            <span
                              key={i}
                              className={`badge ${darkMode ? "bg-secondary text-white" : "bg-light text-dark"} me-1`}
                            >
                              {tag}
                            </span>
                          ))}
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-primary me-1"
                            onClick={() => {
                              setEditing(task);
                              setModalOpen(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-success me-1"
                            onClick={() => handleToggleTask(task._id)}
                          >
                            Toggle
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDeleteTask(task._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No tasks found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Task Modal */}
      <TaskModal
        show={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        editing={editing}
        onSave={handleSaveTask}
      />
    </div>
  );
}
