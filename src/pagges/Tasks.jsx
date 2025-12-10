import React, { useState, useEffect } from "react";

const STORAGE_KEY = "event_planner_tasks_v1";


export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [project, setProject] = useState("");
  const [filterProject, setFilterProject] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null); // currently editing task ID

  // notification
  // load from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setTasks(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse tasks from storage", e);
      }
    }
    requestNotificationPermission();
  }, []);

  // save to localStorage when tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // check deadlines every 30 seconds (simple approach)
  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date();
      tasks.forEach((t) => {
        if (!t.completed && t.deadline) {
          const d = new Date(t.deadline);
          // notify if deadline within next 10 minutes (600000 ms)
          const diff = d - now;
          if (diff > 0 && diff <= 10 * 60 * 1000 && !t._notifiedSoon) {
            // small flag to prevent repeated notifications in same session
            t._notifiedSoon = true;
            if (Notification.permission === "granted") {
              new Notification("Upcoming task", {
                body: `${t.title} due at ${d.toLocaleTimeString()}`,
              });
            }
          }
        }
      });
    }, 30000); // 30s
    return () => clearInterval(id);
  }, [tasks]);

  //Funcion

  const filteredTasks =
    (filterProject ? tasks.filter(t => t.project === filterProject) : tasks)
      .filter(t => statusFilter === "pending" ? !t.completed :
        statusFilter === "completed" ? t.completed : true)
      .sort((a, b) => {
        if (sortBy === "priority") {
          const priorityOrder = { High: 1, Medium: 2, Low: 3 };
          return (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4);
        } else if (sortBy === "deadline") {
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return new Date(a.deadline) - new Date(b.deadline);
        }
        return 0;
      });

  const updateTaskField = (id, field, value) => {
    setTasks(prevTasks =>
      prevTasks.map(t =>
        t.id === id
          ? {
            ...t,
            [field]: field === "deadline" && value ? new Date(value).toISOString() : value,
          }
          : t
      )
    );
  };

  const requestNotificationPermission = () => {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      Notification.requestPermission();
    }
  };

  const addTask = () => {
    if (!title.trim()) return;
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      project: project.trim() || "General", // default to General if empty
      deadline: deadline ? new Date(deadline).toISOString() : "",
      category: category.trim(),
      priority,
      completed: false,
    };

    setTasks((s) => [...s, newTask]);
    setTitle("");
    setDeadline("");
    setCategory("");
    setProject("");
    setPriority("Medium");
  };

  const toggle = (id) => {
    setTasks((s) => s.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const remove = (id) => {
    setTasks((s) => s.filter(t => t.id !== id));
  };

  const pending = tasks.filter(t => !t.completed).length;
  const completed = tasks.filter(t => t.completed).length;

  return (
    <div className="tasks-app">
      <div className="app-container">
        <div className="app">
          {/* HEADER */}
          <div className="header">
            <h1>
              <img src="/calendar_icon.png" alt="" className="header-icon" />
              Event Planner
            </h1>
            <p className="subtitle">Organize tasks • Track deadlines • Stay productive</p>
          </div>

          {/* TASK SECTION */}
          <div className="tasks-page-scroll">

            <div className="tasks-page">
              <section className="add">
                <input
                  placeholder="Project name (optional)"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                />

                <input
                  placeholder="Task title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <input
                  type="datetime-local"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  title="Deadline (optional)"
                />
                <input
                  placeholder="Category (e.g., Catering)"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />

                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>

                <div className="button-wrapper">
                  <button onClick={addTask}>Add Task</button>
                </div>
              </section>


              <section className="summary">
                <p>Pending: {pending} • Completed: {completed}</p>
              </section>

              <section className="list">
                {tasks.length === 0 && <p>No tasks yet — add your first task.</p>}

                <select value={filterProject} onChange={(e) => setFilterProject(e.target.value)}>
                  <option value="">All Projects</option>
                  {[...new Set(tasks.map(t => t.project))].map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {/*add*/}
                <div className="filters" style={{ marginBottom: "10px", display: "flex", gap: "10px" }}>
                  {/* Status Filter */}
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">All Tasks</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                  </select>

                  {/* Sort By */}
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="">No Sort</option>
                    <option value="priority">Sort by Priority</option>
                    <option value="deadline">Sort by Deadline</option>
                  </select>
                </div>


                <div className="task-scroll">
                  <ul>
                    {filteredTasks.map((t) => (
                      <li key={t.id} className={t.completed ? "done" : ""}>
                        {editingTaskId === t.id ? (
                          // === EDIT MODE ===
                          <div className="edit-task">
                            <input
                              value={t.title}
                              onChange={e => updateTaskField(t.id, "title", e.target.value)}
                            />
                            <input
                              type="datetime-local"
                              value={t.deadline ? t.deadline.slice(0, 16) : ""}
                              onChange={e => updateTaskField(t.id, "deadline", e.target.value)}
                            />
                            <input
                              value={t.category}
                              onChange={e => updateTaskField(t.id, "category", e.target.value)}
                            />
                            <input
                              value={t.project}
                              onChange={e => updateTaskField(t.id, "project", e.target.value)}
                            />
                            <select
                              value={t.priority}
                              onChange={e => updateTaskField(t.id, "priority", e.target.value)}
                            >
                              <option>Low</option>
                              <option>Medium</option>
                              <option>High</option>
                            </select>
                            <button onClick={() => setEditingTaskId(null)}>Save</button>
                          </div>
                        ) : (
                            // === DISPLAY MODE ===
                            <div className="left" onClick={() => toggle(t.id)}>
                              <input type="checkbox" className="box" checked={t.completed} readOnly />
                              <div>
                                <strong>{t.title}</strong>
                                <div className="meta">
                                  {t.project && <span className="chip">Project: {t.project}</span>}
                                  {t.category && <span className="chip">{t.category}</span>}
                                  {t.priority && <span className="chip">Priority: {t.priority}</span>}
                                  {t.deadline && (
                                    <span className="chip">
                                      Due: {new Date(t.deadline).toLocaleString()}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        <div className="right">
                          {editingTaskId !== t.id && (
                            <button onClick={() => setEditingTaskId(t.id)}>Edit</button>
                          )}
                          <button onClick={() => remove(t.id)}>Delete</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

            </div>
          </div>

          {/* FOOTER */}
          <footer>
            <p>This App helps you to successfully plan your Project and gives you the best Organogram you desire</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

