import React, { useState } from "react";
import "./AdminDashboard.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const feedbackStats = [
  { course: "CS101", responses: 45, rating: 4.2 },
  { course: "MATH201", responses: 38, rating: 4.5 },
  { course: "PHYS101", responses: 52, rating: 3.8 },
  { course: "ENG102", responses: 41, rating: 4.1 },
  { course: "CHEM101", responses: 36, rating: 4.3 },
];

const responseData = [
  { name: "Excellent", value: 35, color: "#22c55e" },
  { name: "Good", value: 40, color: "#3b82f6" },
  { name: "Average", value: 18, color: "#f59e0b" },
  { name: "Poor", value: 7, color: "#ef4444" },
];

const trendData = [
  { month: "Jan", satisfaction: 3.8 },
  { month: "Feb", satisfaction: 4.1 },
  { month: "Mar", satisfaction: 4.0 },
  { month: "Apr", satisfaction: 4.3 },
  { month: "May", satisfaction: 4.2 },
  { month: "Jun", satisfaction: 4.5 },
];

const recentForms = [
  {
    id: 1,
    title: "Course Evaluation - Spring 2024",
    responses: 156,
    status: "Active",
    created: "2024-01-15",
  },
  {
    id: 2,
    title: "Instructor Feedback Form",
    responses: 89,
    status: "Active",
    created: "2024-01-10",
  },
  {
    id: 3,
    title: "Midterm Course Review",
    responses: 234,
    status: "Closed",
    created: "2024-01-05",
  },
  {
    id: 4,
    title: "Lab Session Feedback",
    responses: 67,
    status: "Active",
    created: "2024-01-08",
  },
];

export default function AdminDashboard() {
  const [view, setView] = useState("overview");
  const [feedbackList, setFeedbackList] = useState([]);
  const [feedbackForm, setFeedbackForm] = useState({
    studentName: "",
    department: "",
    feedback: "",
    rating: "",
  });

  const handleFeedbackChange = (e) => {
    setFeedbackForm({ ...feedbackForm, [e.target.name]: e.target.value });
  };

  const handleSendFeedback = () => {
    if (
      feedbackForm.studentName &&
      feedbackForm.department &&
      feedbackForm.feedback &&
      feedbackForm.rating
    ) {
      const newFeedback = {
        id: feedbackList.length + 1,
        ...feedbackForm,
      };
      setFeedbackList([...feedbackList, newFeedback]);
      localStorage.setItem(
        "studentFeedback",
        JSON.stringify([...feedbackList, newFeedback])
      );
      setFeedbackForm({
        studentName: "",
        department: "",
        feedback: "",
        rating: "",
      });
      alert("✅ Feedback sent to student successfully!");
    } else {
      alert("⚠️ Please fill all fields before sending feedback.");
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Navbar */}
      <nav className="navbar">
        <h1>Admin Dashboard</h1>
        <ul className="nav-links">
          <li
            className={view === "overview" ? "active" : ""}
            onClick={() => setView("overview")}
          >
            Overview
          </li>
          <li
            className={view === "analytics" ? "active" : ""}
            onClick={() => setView("analytics")}
          >
            Analytics
          </li>
          <li
            className={view === "forms" ? "active" : ""}
            onClick={() => setView("forms")}
          >
            Forms
          </li>
          <li
            className={view === "sendFeedback" ? "active" : ""}
            onClick={() => setView("sendFeedback")}
          >
            Send Feedback
          </li>
          <li
            className={view === "reports" ? "active" : ""}
            onClick={() => setView("reports")}
          >
            Reports
          </li>
        </ul>
      </nav>

      <div className="content">
        {/* OVERVIEW */}
        {view === "overview" && (
          <>
            <section className="header-section">
              <h2>Overview of Feedback and Performance</h2>
              <p>Summary stats and recent activity</p>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <p>Total Students</p>
                <h3>1,234</h3>
                <span className="stat-change positive">+12%</span>
              </div>
              <div className="stat-card">
                <p>Active Forms</p>
                <h3>23</h3>
              </div>
              <div className="stat-card">
                <p>Response Rate</p>
                <h3>87%</h3>
              </div>
              <div className="stat-card">
                <p>Avg. Rating</p>
                <h3>4.2</h3>
              </div>
            </section>

            <section className="grid-two">
              <div className="card recent-feedback">
                <h3>Recent Feedback Overview</h3>
                {feedbackStats.slice(0, 3).map((stat) => (
                  <div key={stat.course} className="feedback-item">
                    <span>{stat.course}</span>
                    <span>
                      {stat.responses} responses | ⭐ {stat.rating}
                    </span>
                  </div>
                ))}
                <button
                  className="primary-btn"
                  onClick={() => setView("analytics")}
                >
                  View All Analytics
                </button>
              </div>

              <div className="card quick-actions">
                <h3>Quick Actions</h3>
                <button
                  onClick={() => setView("sendFeedback")}
                  className="secondary-btn"
                >
                  ✉️ Send Feedback to Student
                </button>
              </div>
            </section>
          </>
        )}

        {/* SEND FEEDBACK SECTION */}
        {view === "sendFeedback" && (
          <section className="card feedback-form-section">
            <h2>✉️ Send Feedback to Student</h2>
            <p>Provide feedback that students can view on their dashboard.</p>
            <div className="form">
              <input
                type="text"
                name="studentName"
                placeholder="Student Name"
                value={feedbackForm.studentName}
                onChange={handleFeedbackChange}
                
              />
              <input
                type="text"
                name="department"
                placeholder="Department"
                value={feedbackForm.department}
                onChange={handleFeedbackChange}
              />
              <textarea
                name="feedback"
                placeholder="Feedback Message"
                value={feedbackForm.feedback}
                onChange={handleFeedbackChange}
              ></textarea>
              <input
                type="number"
                name="rating"
                placeholder="Rating (1-5)"
                min="1"
                max="5"
                value={feedbackForm.rating}
                onChange={handleFeedbackChange}
              />
              <button className="primary-btn" onClick={handleSendFeedback}>
                🚀 Send Feedback
              </button>
              <button className="back-btn" onClick={() => setView("overview")}>
                ← Back to Dashboard
              </button>
            </div>
          </section>
        )}

        {/* Other sections unchanged */}
        {view === "analytics" && (
          <section className="analytics-section">
            <h2>Analytics Dashboard</h2>
            <div className="grid-two">
              <div className="card chart-card">
                <h3>Course Performance</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={feedbackStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course" />
                    <YAxis domain={[0, 5]} />
                    <Tooltip />
                    <Bar dataKey="rating" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="card chart-card">
                <h3>Response Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={responseData}
                      cx="50%"
                      cy="50%"
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={80}
                      dataKey="value"
                    >
                      {responseData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card full-width">
              <h3>Satisfaction Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 5]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="satisfaction"
                    stroke="#22c55e"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <button onClick={() => setView("overview")} className="back-btn">
              ← Back
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
