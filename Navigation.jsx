import React from "react";
import "./Navigation.css";

const Navigation = ({
  userRole,
  currentView,
  onViewChange,
  onRoleSwitch,
  onLogout,
}) => {
  const adminNavItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "forms", label: "Manage Forms", icon: "📄" },
    { id: "student-feedback", label: "Student Feedback", icon: "💬" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "reports", label: "Reports", icon: "📚" },
  ];

  const studentNavItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "feedback", label: "Submit Feedback", icon: "📝" },
    { id: "history", label: "My Submissions", icon: "📖" },
    { id: "admin-feedback", label: "Feedback from Admin", icon: "💬" },
    { id: "results", label: "Results", icon: "📈" },
  ];

  const navItems = userRole === "admin" ? adminNavItems : studentNavItems;

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Feedback System</h1>
        <div className="role-section">
          <span
            className={`badge ${
              userRole === "admin" ? "badge-admin" : "badge-student"
            }`}
          >
            {userRole === "admin" ? "Admin" : "Student"}
          </span>
          <button className="btn-outline small" onClick={onRoleSwitch}>
            🔄 Switch Role
          </button>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-btn ${
                  currentView === item.id ? "active" : ""
                }`}
                onClick={() => onViewChange(item.id)}
              >
                <span className="icon">{item.icon}</span> {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-btn">
          ⚙️ Settings
        </button>
        <button className="nav-btn logout" onClick={onLogout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Navigation;
