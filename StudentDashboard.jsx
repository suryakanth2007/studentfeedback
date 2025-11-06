import React, { useState, useEffect } from "react";
import "./StudentDashboard.css";
import {
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  Settings,
  LogOut,
  RefreshCw,
  User,
} from "lucide-react";

const StudentDashboard = ({ onLogout, onRoleSwitch }) => {
  const [currentView, setCurrentView] = useState("dashboard");
  const [students, setStudents] = useState([]);

  const [newStudent, setNewStudent] = useState({
    name: "",
    department: "",
    feedback: "",
    rating: "",
  });

  useEffect(() => {
    const stored = localStorage.getItem("studentFeedback");
    if (stored) {
      setStudents(JSON.parse(stored));
    }
  }, []);

  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (
      newStudent.name &&
      newStudent.department &&
      newStudent.feedback &&
      newStudent.rating
    ) {
      const newEntry = { id: students.length + 1, ...newStudent };
      const updated = [...students, newEntry];
      setStudents(updated);
      localStorage.setItem("studentFeedback", JSON.stringify(updated));
      setNewStudent({ name: "", department: "", feedback: "", rating: "" });
      alert("✅ Feedback submitted successfully!");
    }
  };

  return (
    <div className="student-dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>🎓 Feedback System</h2>
          <div className="role">
            <User size={18} />
            <span>Student</span>
          </div>
          <button className="switch-btn" onClick={onRoleSwitch}>
            <RefreshCw size={16} /> Switch Role
          </button>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${currentView === "dashboard" ? "active" : ""}`}
            onClick={() => setCurrentView("dashboard")}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button
            className={`nav-item ${currentView === "feedback" ? "active" : ""}`}
            onClick={() => setCurrentView("feedback")}
          >
            <MessageSquare size={18} /> Submit Feedback
          </button>
          <button
            className={`nav-item ${currentView === "history" ? "active" : ""}`}
            onClick={() => setCurrentView("history")}
          >
            <BookOpen size={18} /> Admin Feedback
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item">
            <Settings size={18} /> Settings
          </button>
          <button className="nav-item logout" onClick={onLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        {currentView === "dashboard" && (
          <section className="overview">
            <h2>📊 Dashboard Overview</h2>
            <div className="cards">
              <div className="card">
                <h3>Total Feedbacks</h3>
                <p>{students.length}</p>
              </div>
              <div className="card">
                <h3>Average Rating</h3>
                <p>
                  {students.length > 0
                    ? (
                        students.reduce(
                          (sum, s) => sum + Number(s.rating || 0),
                          0
                        ) / students.length
                      ).toFixed(1)
                    : "0"}
                </p>
              </div>
            </div>
          </section>
        )}

        {currentView === "feedback" && (
          <section className="feedback-form">
            <h2>📝 Submit Feedback</h2>
            <div className="form">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={newStudent.name}
                onChange={handleChange}
              />
              <input
                type="text"
                name="department"
                placeholder="Department"
                value={newStudent.department}
                onChange={handleChange}
              />
              <textarea
                name="feedback"
                placeholder="Your Feedback"
                value={newStudent.feedback}
                onChange={handleChange}
              ></textarea>
              <input
                type="number"
                name="rating"
                placeholder="Rating (1-5)"
                value={newStudent.rating}
                onChange={handleChange}
                min="1"
                max="5"
              />
              <button onClick={handleAdd} className="add-btn">
                ➕ Add Feedback
              </button>
            </div>
          </section>
        )}

        {currentView === "history" && (
          <section className="feedback-history">
            <h2>📖 Feedbacks from Admin</h2>
            <div className="list">
              {students.length === 0 ? (
                <p>No feedback received yet.</p>
              ) : (
                students.map((s) => (
                  <div key={s.id} className="student-card">
                    <div className="student-header">
                      <h3>{s.name}</h3>
                      <span className="badge">{s.department}</span>
                    </div>
                    <p>{s.feedback}</p>
                    <p className="rating">⭐ {s.rating}</p>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        <footer className="footer">
          <p>© 2025 Student Feedback System</p>
        </footer>
      </main>
    </div>
  );
};

export default StudentDashboard;
