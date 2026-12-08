
import { useEffect, useState } from "react";
import {
  LayoutDashboard, CheckCircle, Clock,
  ListTodo, Plus, Search, Trash2,
  Pencil, LogOut, Check, X
} from "lucide-react";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError("Unable to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);


const saveTask = async (e) => {
  e.preventDefault();

  if (!title.trim()) return;

  try {
    const taskData = {
      title,
      description,
      priority,
      dueDate: dueDate || null
    };

    if (editingTask) {
      await API.put(`/tasks/${editingTask._id}`, taskData);
    } else {
      await API.post("/tasks", taskData);
    }

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setEditingTask(null);
    setShowForm(false);
    setError("");

    await fetchTasks();

  } catch (err) {
    setError("Unable to save task.");
  }
};

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  const toggleStatus = async (task) => {
    try {
      await API.patch(`/tasks/${task._id}/status`, {
        status: task.status === "completed"
          ? "pending"
          : "completed"
      });

      await fetchTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  const startEdit = (task) => {
  setEditingTask(task);
  setTitle(task.title);
  setDescription(task.description || "");
  setPriority(task.priority || "Medium");
  setDueDate(
    task.dueDate ? task.dueDate.slice(0, 10) : ""
  );
  setShowForm(true);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" || task.status === filter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completed = tasks.filter(
    task => task.status === "completed"
  ).length;

  const pending = tasks.length - completed;

  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <div className="sidebar-logo">
          <CheckSquareIcon />
          <span>TaskFlow</span>
        </div>

        <p className="sidebar-heading">MENU</p>

        <div className="sidebar-link active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="sidebar-link">
          <ListTodo size={19} />
          My Tasks
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div>
              <strong>{user?.name || "User"}</strong>
              <small>Member</small>
            </div>
          </div>

          <button className="logout-button" onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your work and stay productive.</p>
          </div>

          <button
            className="add-task-button"
            onClick={() => {
              setEditingTask(null);
              setTitle("");
              setDescription("");
              setShowForm(true);
              setPriority("Medium");
              setDueDate("");
            }}
          >
            <Plus size={19} /> Add New Task
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">
              <ListTodo />
            </div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock />
            </div>
            <p>Pending Tasks</p>
            <h2>{pending}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle />
            </div>
            <p>Completed Tasks</p>
            <h2>{completed}</h2>
          </div>

        </section>

        <section className="task-section">

          <div className="task-section-header">
            <div>
              <h2>My Tasks</h2>
              <p>Organize and track your daily activities.</p>
            </div>

            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-tabs">
            {["all", "pending", "completed"].map(item => (
              <button
                key={item}
                className={filter === item ? "filter-active" : ""}
                onClick={() => setFilter(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="empty-state">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <ListTodo size={42} />
              <h3>No tasks found</h3>
              <p>Create a task to get started!</p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map(task => (
                <div className="task-card" key={task._id}>

                  <button
                    className={`complete-button ${
                      task.status === "completed" ? "checked" : ""
                    }`}
                    onClick={() => toggleStatus(task)}
                    title="Toggle status"
                  >
                    {task.status === "completed" && <Check size={16} />}
                  </button>

                  <div className="task-info">
                    <h3 className={
                      task.status === "completed" ? "task-done" : ""
                    }>
                      {task.title}
                    </h3>

                    <p>{task.description || "No description"}</p>

                    <span className={
                      task.status === "completed"
                        ? "status-completed"
                        : "status-pending"
                    }>
                      {task.status}
                    </span>
                    <span className={`priority-badge priority-${(
                        task.priority || "Medium"
                        ).toLowerCase()}`}>
                        {task.priority || "Medium"} Priority
                    </span>

                    {task.dueDate && (
                        <span className="due-date">
                            Due: {new Date(task.dueDate).toLocaleDateString("en-IN")}
                        </span>
                        )}

                  </div>

                  <div className="task-actions">
                    <button onClick={() => startEdit(task)} title="Edit">
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      title="Delete"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}

        </section>

      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="task-modal">

            <div className="modal-header">
              <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>
              <button onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={saveTask}>
              <label>Task Title</label>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Enter task title"
                required
                autoFocus
              />

              <label>Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Enter task description"
                rows="4"
              />

              <label>Priority</label>
              <select
               value={priority}
               onChange={(e) => setPriority(e.target.value)}
               className="task-input"
               >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
               </select>
                <label>Due Date</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="task-input"
                />

              <button className="add-task-button" type="submit">
                {editingTask ? "Save Changes" : "Create Task"}
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

function CheckSquareIcon() {
  return <CheckCircle size={29} />;
}

export default Dashboard;
