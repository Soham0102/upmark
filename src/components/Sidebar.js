import { useState } from "react";
import "../styles/sidebar.css";

export default function Sidebar({ setPage }) {
  const [activePage, setActivePage] = useState("dashboard");

  const handlePageChange = (page) => {
    setActivePage(page);
    setPage(page);
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "habits", label: "Habits", icon: "✅" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🎯</span>
          <span className="logo-text">Upmark</span>
        </div>
        <div className="logo-tagline">Build Better Habits</div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => handlePageChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {activePage === item.id && <div className="active-indicator" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">S</div>
          <div className="user-info">
            <div className="user-name">Soham</div>
            <div className="user-status">Premium</div>
          </div>
        </div>
      </div>
    </div>
  );
}