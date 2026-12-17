import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import '../styles/Dashboard.css';

function Settings() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        <Header />
        <div className="dashboard-content">
          <div className="welcome-section">
            <div>
              <p className="welcome-label">ACCOUNT</p>
              <h1>Settings</h1>
              <p>Workspace preferences will be connected here later.</p>
            </div>
          </div>
          <section className="tasks-section">
            <h2>Workspace</h2>
            <p style={{ color: '#888', marginTop: 10, fontSize: 13 }}>
              You are signed in as a workspace member. Backend settings are not wired yet.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Settings;
