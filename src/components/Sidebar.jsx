import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  ListTodo,
  CheckCircle,
  Settings,
  LogOut,
  CheckSquare
} from 'lucide-react';

function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();
  const currentFilter = new URLSearchParams(location.search).get('filter')?.toLowerCase();

  const isDashboardActive =
    location.pathname === '/dashboard' && currentFilter !== 'completed';
  const isCompletedActive =
    location.pathname === '/dashboard' && currentFilter === 'completed';

  function handleLogout() {
    navigate('/login');
  }

  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <CheckSquare size={27} />
        <span>TaskFlow</span>
      </div>

      <div className="sidebar-section">

        <p className="sidebar-heading">WORKSPACE</p>

        <Link
          to="/dashboard"
          aria-current={isDashboardActive ? 'page' : undefined}
          className={`sidebar-link${isDashboardActive ? ' active' : ''}`}
        >
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </Link>

        <NavLink to="/add-task" className="sidebar-link">
          <ListTodo size={19} />
          <span>Add Task</span>
        </NavLink>

        <Link
          to="/dashboard?filter=completed"
          aria-current={isCompletedActive ? 'page' : undefined}
          className={`sidebar-link${isCompletedActive ? ' active' : ''}`}
        >
          <CheckCircle size={19} />
          <span>Completed</span>
        </Link>

      </div>

      <div className="sidebar-bottom">

        <NavLink to="/settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button
          type="button"
          className="sidebar-link logout-button"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
