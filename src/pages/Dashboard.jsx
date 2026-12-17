import { useEffect, useState } from 'react';


import {
  Plus,
  ListTodo,
  Clock,
  CheckCircle,
  CircleDashed
} from 'lucide-react';

import { useNavigate, useSearchParams } from 'react-router-dom';

import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import TaskCard from '../components/TaskCard';
import { loadTasks, saveTasks } from '../data/tasks';

import '../styles/Dashboard.css';

const VALID_FILTERS = new Set(['all', 'pending', 'in progress', 'completed']);


function Dashboard() {

  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState('');

  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);


  // Calculate statistics

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    task => task.status === 'Pending'
  ).length;

  const inProgressTasks = tasks.filter(
    task => task.status === 'In Progress'
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === 'Completed'
  ).length;


  // Delete task

  function handleDelete(id) {

    setTasks(previousTasks =>
      previousTasks.filter(task => task.id !== id)
    );

  }


  // Update task status

  function handleStatusChange(id, newStatus) {

    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );

  }


  // Search and filter tasks

  const rawFilter = (searchParams.get('filter') || 'all').toLowerCase();
  const selectedFilter = VALID_FILTERS.has(rawFilter) ? rawFilter : 'all';
  const normalizedSearch = search.trim().toLowerCase();

  const filteredTasks = tasks.filter(task => {

    const matchesSearch =
      !normalizedSearch ||
      (task.title || '').toLowerCase().includes(normalizedSearch) ||
      (task.description || '').toLowerCase().includes(normalizedSearch);

    const matchesFilter =
      selectedFilter === 'all' ||
      (task.status || '').toLowerCase() === selectedFilter;

    return matchesSearch && matchesFilter;

  });


  function handleFilter(filter) {

    setSearchParams(
      filter === 'all' ? {} : { filter }
    );

  }


  return (

    <div className="dashboard-layout">

      {/* Sidebar */}

      <Sidebar />


      {/* Main Content */}

      <main className="dashboard-main">

        {/* Header */}

        <Header
          search={search}
          setSearch={setSearch}
        />


        {/* Dashboard Content */}

        <div className="dashboard-content">

          <div className="welcome-section">

            <div>
              <p className="welcome-label">YOUR PRODUCTIVITY</p>

              <h1>Let's get things done.</h1>

              <p>Here's what's happening with your tasks today.</p>
            </div>

            <button
              type="button"
              className="add-task-button"
              onClick={() => navigate('/add-task')}
            >
              <Plus size={19} />
              Add New Task
            </button>

          </div>


          {/* Statistics */}

          <div className="stats-grid">

            <div className="stat-card">

              <div className="stat-icon total-icon">
                <ListTodo />
              </div>

              <p>Total Tasks</p>

              <h2>{totalTasks}</h2>

            </div>


            <div className="stat-card">

              <div className="stat-icon pending-icon">
                <Clock />
              </div>

              <p>Pending</p>

              <h2>{pendingTasks}</h2>

            </div>


            <div className="stat-card">

              <div className="stat-icon progress-icon">
                <CircleDashed />
              </div>

              <p>In Progress</p>

              <h2>{inProgressTasks}</h2>

            </div>


            <div className="stat-card">

              <div className="stat-icon completed-icon">
                <CheckCircle />
              </div>

              <p>Completed</p>

              <h2>{completedTasks}</h2>

            </div>

          </div>


          {/* Task Section */}

          <section className="tasks-section">

            <div className="tasks-heading">

              <div>
                <h2>My Tasks</h2>

                <p>Manage and track your daily activities.</p>
              </div>

              <span className="task-count">
                {filteredTasks.length} {filteredTasks.length === 1 ? 'Task' : 'Tasks'}
              </span>

            </div>


            {/* Filters */}

            <div className="filter-tabs">

              <button
                type="button"
                className={selectedFilter === 'all' ? 'active' : ''}
                onClick={() => handleFilter('all')}
              >
                All Tasks
              </button>

              <button
                type="button"
                className={selectedFilter === 'pending' ? 'active' : ''}
                onClick={() => handleFilter('pending')}
              >
                Pending
              </button>

              <button
                type="button"
                className={selectedFilter === 'in progress' ? 'active' : ''}
                onClick={() => handleFilter('in progress')}
              >
                In Progress
              </button>

              <button
                type="button"
                className={selectedFilter === 'completed' ? 'active' : ''}
                onClick={() => handleFilter('completed')}
              >
                Completed
              </button>

            </div>


            {/* Task Cards */}

            <div className="task-grid">

              {filteredTasks.length > 0 ? (

                filteredTasks.map(task => (

                  <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={handleDelete}
                    onStatusChange={handleStatusChange}
                  />

                ))

              ) : (

                <div className="empty-tasks">
                  <h3>No tasks found</h3>
                  <p>Try another search or create a new task.</p>
                </div>

              )}

            </div>

          </section>

        </div>

      </main>

    </div>

  );

}

export default Dashboard;