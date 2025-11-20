"use client";

import { useState, useEffect } from "react";

export default function ManageFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const fetchData = async () => {
    const res = await fetch("/api/feedback");
    const data = await res.json();
    setFeedbacks(data.feedbacks || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (item) => {
    setEditId(item._id);
    setForm({
      name: item.name,
      email: item.email,
      message: item.message,
    });
  };

  const handleUpdate = async () => {
    const res = await fetch(`/api/feedback/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Updated Successfully!");
      setEditId(null);
      setForm({ name: "", email: "", message: "" });
      fetchData();
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure to delete?")) return;

    const res = await fetch(`/api/feedback/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Deleted Successfully!");
      fetchData();
    }
  };

  return (
    <div className="feedback-page">

      {/* NAVBAR */}
      <nav className="radar-nav">
        <a href="/" className="radar-brand">WeatherApp</a>

        <div className="radar-links">
          <a href="/weather" className="radar-link">Weather</a>
          <a href="/weather-news" className="radar-link">News</a>
          <a href="/feedback" className="radar-link">Feedback</a>
          <a href="/radar" className="radar-link ">Radar Map</a>

        </div>
      </nav>

      <div className="container py-4">

        <h2 className="text-center mb-4">Manage Feedbacks</h2>

        {/* Edit Form */}
        {editId && (
          <div className="card shadow mb-4">
            <div className="card-header bg-warning">Edit Feedback</div>
            <div className="card-body">
              <input
                className="form-control mb-3"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                className="form-control mb-3"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <textarea
                className="form-control mb-3"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              ></textarea>

              <button className="btn btn-primary me-2" onClick={handleUpdate}>
                Update
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => {
                  setEditId(null);
                  setForm({ name: "", email: "", message: "" });
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="card shadow">
          <div className="card-header bg-dark text-white">Feedback List</div>
          <div className="card-body table-responsive">
            <table className="table table-striped text-center">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {feedbacks.map((fb, i) => (
                  <tr key={fb._id}>
                    <td>{i + 1}</td>
                    <td>{fb.name}</td>
                    <td>{fb.email}</td>
                    <td>{fb.message}</td>
                    <td>{new Date(fb.createdAt).toLocaleString()}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(fb)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(fb._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style jsx>{`
        .feedback-page {
          min-height: 100vh;
          background: #f4f7fa;
        }

        .radar-nav {
          height: 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
          background: #1b1f24;
          color: white;
          font-family: Arial, sans-serif;
        }

        .radar-brand {
          font-size: 22px;
          font-weight: bold;
          color: #ccc;
          text-decoration: none;
          font-family: Georgia, 'Times New Roman', Times, serif;
        }

        .radar-links {
          display: flex;
          gap: 20px;
          font-family: Georgia, 'Times New Roman', Times, serif;
        }

        .radar-link {
          color: #ccc;
          text-decoration: none;
          font-size: 16px;
          transition: 0.3s ease;
        }

        .radar-link:hover,
        .radar-link.active {
          color: #4da6ff;
        }
      `}</style>
    </div>
  );
}
