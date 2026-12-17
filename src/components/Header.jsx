import { Search, Bell, User } from 'lucide-react';

function Header({ search, setSearch }) {

  return (

    <header className="dashboard-header">

      <div className="header-title">

        <h2>My Workspace</h2>

        <p>Manage your tasks and stay productive.</p>

      </div>

      <div className="header-actions">

        {setSearch && (
          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>
        )}

        <button className="notification-button" type="button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="user-profile">

          <div className="profile-avatar">
            <User size={20} />
          </div>

          <div className="profile-info">
            <strong>My Account</strong>
            <span>Workspace Member</span>
          </div>

        </div>

      </div>

    </header>

  );

}

export default Header;
