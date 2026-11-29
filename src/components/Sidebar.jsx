import React from 'react';
import {
  IconWind,
  IconDashboard,
  IconGauge,
  IconChat,
  IconShield,
  IconCalendar,
  IconInfo,
} from './Icons.jsx';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: IconDashboard },
  { id: 'checker', label: 'AQI Checker', icon: IconGauge },
  { id: 'assistant', label: 'AI Assistant', icon: IconChat },
  { id: 'tips', label: 'Safety Tips', icon: IconShield },
  { id: 'planner', label: 'Daily Planner', icon: IconCalendar },
  { id: 'about', label: 'About Project', icon: IconInfo },
];

export default function Sidebar({ activeTab, onSelectTab, mobileOpen, onCloseMobile, profile }) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Primary Navigation">
        <div>
          <div className="brand">
            <div className="brand-logo">
              <IconWind size={22} />
            </div>
            <div className="brand-text">
              <h1>SmogSafe AI</h1>
              <span>Urban Air Assistant</span>
            </div>
          </div>

          <nav className="nav-menu">
            {NAV_ITEMS.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onSelectTab(item.id);
                    onCloseMobile();
                  }}
                >
                  <IconComponent size={19} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-footer-title">Active Profile</div>
          <p>
            <strong>{profile.city}</strong>
            <br />
            AQI: <strong>{profile.aqi}</strong> ({profile.isSample ? 'Sample Demo' : 'Manual Entry'})
          </p>
        </div>
      </aside>
    </>
  );
}
