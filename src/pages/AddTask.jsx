import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { loadTasks, saveTasks } from '../data/tasks';
import '../styles/Dashboard.css';

function formatDueDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  });
}

function AddTask() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Pending');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    setError('');
    const tasks = loadTasks();
    const nextId = tasks.reduce((max, task) => Math.max(max, Number(task.id) || 0), 0) + 1;

    const newTask = {
      id: nextId,
      title: title.trim(),
      description: description.trim() || 'No description provided.',
      priority,
      status,
      dueDate: formatDueDate(dueDate) || 'No due date'
    };

    saveTasks([newTask, ...tasks]);
    navigate('/dashboard');
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <Header />
        <div className="dashboard-content">
          <div className="welcome-section">
            <div>
              <p className="welcome-label">NEW TASK</p>
              <h1>Add a task.</h1>
              <p>Fill in the details and it will show up on your dashboard.</p>
            </div>
          </div>

          <section className="tasks-section" style={{ maxWidth: 560 }}>
            <form onSubmit={handleSubmit}>
              {error && <p className="form-error" role="alert">{error}</p>}

              <label htmlFor="title">Title</label>
              <input
                id="title"
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError('');
                }}
                required
                style={inputStyle}
              />

              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                placeholder="Add a short description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                style={{ ...inputStyle, height: 'auto', padding: '12px 13px', resize: 'vertical' }}
              />

              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                style={inputStyle}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={inputStyle}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <label htmlFor="dueDate">Due date</label>
              <input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={inputStyle}
              />

              <button type="submit" className="add-task-button" style={{ marginTop: 22 }}>
                Save Task
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

const inputStyle = {
  display: 'block',
  width: '100%',
  height: 47,
  border: '1px solid #dededb',
  borderRadius: 7,
  padding: '0 13px',
  outline: 'none',
  fontSize: 14,
  background: '#fff',
  margin: '8px 0 16px'
};

export default AddTask;
