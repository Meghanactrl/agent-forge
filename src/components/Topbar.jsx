import { Activity } from "./Icons.jsx";

export default function Topbar({ page }) {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h1>{page || "Dashboard"}</h1>
        <p>
          Welcome to your SmogSafe environment
        </p>
      </div>

      <div className="topbar-profile">
        <div className="status-indicator">
          <Activity size={18} />
        </div>

        <div className="profile-info">
          <strong>SmogSafe</strong>
          <span>AI Environment</span>
        </div>
      </div>
    </header>
  );
}
