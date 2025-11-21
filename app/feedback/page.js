"use client";

import { useState } from "react";

export default function FeedbackFormPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Feedback Submitted!");
      setForm({ name: "", email: "", message: "" });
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
          <a href="/radar" className="radar-link ">Radar Map</a>
          <a href="/feedback/manage" className="radar-link">Reviews</a>
        </div>
      </nav>

      <h2 className="text-center mb-4 mt-4">Add Your Feedback</h2>

      <div className="card shadow feedback-card">
        <div className="card-header bg-primary text-white">Feedback </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-3"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              className="form-control mb-3"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />

            <textarea
              className="form-control mb-3"
              placeholder="Message"
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            ></textarea>

            <button className="btn btn-success w-100">Submit Feedback</button>
          </form>
        </div>
      </div>

      {/* GLOBAL STYLES */}
      <style jsx>{`
        .feedback-page {
          width: 100%;
          min-height: 100vh;
          background: #f4f7fa;
          padding-bottom: 50px;
        }

        /* NAVBAR STYLES */
        .radar-nav {
          height: 65px;
          background: #1b1f24;
          color: white;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: Arial;
        }

        .radar-brand {
          font-size: 22px;
          font-weight: bold;
          text-decoration: none;
          color: #ccc;
          font-family: Georgia, "Times New Roman", Times, serif;
        }

        .radar-links {
          display: flex;
          gap: 20px;
          font-family: Georgia, "Times New Roman", Times, serif;
        }

        .radar-link {
          color: #ccc;
          text-decoration: none;
          font-size: 16px;
          transition: 0.2s;
        }

        .radar-link:hover,
        .radar-link.active {
          color: #4da6ff;
        }

  .feedback-page {
    width: 100%;
    min-height: 100vh;
    background: url("/weather-bg/default.jpg");
    background-size: cover;
    background-position: center;
    backdrop-filter: blur(4px);
    padding-bottom: 60px;
  }

  .feedback-card {
    max-width: 450px;
    margin: auto;
    margin-top: 40px;

    padding: 25px;
    border-radius: 25px;
    background: rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.35);
    box-shadow: 0px 10px 25px rgba(0,0,0,0.25);

    animation: fadeInUp 0.8s ease-in-out;
  }

  .card-header {
    text-align: center;
    font-size: 22px;
    font-weight: bold;
    background: linear-gradient(90deg, #007bff, #00c6ff);
    border-radius: 20px 20px 0 0 !important;
    padding: 15px;
    color: white;
  }

  .form-control {
    height: 48px;
    font-size: 16px;
    border-radius: 12px;
    border: 2px solid rgba(0, 123, 255, 0.4);
    background: rgba(255, 255, 255, 0.9);
    transition: 0.3s;
  }

  .form-control:hover {
    box-shadow: 0px 0px 12px rgba(0, 123, 255, 0.5);
    transform: scale(1.02);
  }

  textarea.form-control {
    height: auto;
  }

  button {
    background: linear-gradient(90deg, #28a745, #4cd964);
    font-size: 18px;
    font-weight: bold;
    border-radius: 12px;
    padding: 12px;
    border: none;
    transition: 0.3s;
  }

  button:hover {
    transform: translateY(-3px);
    box-shadow: 0px 5px 18px rgba(0,255,150,0.4);
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }

      `}</style>
    </div>
  );
}
