

"use client";
import Link from "next/link";
import "./home.css"
export default function Home() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg  px-3">
        <a className="navbar-brand fw-bold text-info navicon nav-link" href="/">WeatherApp</a>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item mx-2">
            <button className="navbarbutton">            
              <a className="nav-link" href="/radar">Radar Map</a>
</button>
          </li>
          <li className="nav-item mx-2">
            <button className="navbarbutton">
            <a className="nav-link" href="/weather-news">Weather News</a>

            </button>
          </li>

          <li className="nav-item mx-2">
            <button className="navbarbutton">
            <a className="nav-link" href="/feedback">Feedback</a>
            
            </button>
          </li>

          <li className="nav-item mx-2">
            <button className="navbarbutton">
            <a className="nav-link" href="/feedback/manage">Reviews</a>
            
            </button>
          </li>

        </ul>
      </nav>

      {/* Hero Section */}
      <div className="container text-center mt-5">
        <h1 className="display-4 fw-bold text">Weather Finder App</h1>
        <p className="lead mt-3">
          Enter any city and get real-time temperature, humidity & weather conditions.
        </p>

        <Link href="/weather">
          <button className="explore">Explore Weather</button>
        </Link>
      </div>

     {/* Weather Highlights Section */}
<div className="container mt-5">
  <h2 className="fw-bold text-center mb-4 text-info">Why Use WeatherApp?</h2>

  <div className="row g-4">
    
    <div className="col-md-4">
      <div className="highlight-card shadow p-4 text-center">
        <i className="bi bi-cloud-sun fs-1 text-warning"></i>
        <h5 className="fw-bold mt-3">Live Weather Updates</h5>
        <p>Get real-time temperature, humidity, wind speed & more for any city.</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="highlight-card shadow p-4 text-center">
        <i className="bi bi-geo-alt fs-1 text-danger"></i>
        <h5 className="fw-bold mt-3">Accurate City Search</h5>
        <p>Find weather reports instantly with precise city-based forecasting.</p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="highlight-card shadow p-4 text-center">
        <i className="bi bi-bar-chart fs-1 text-primary"></i>
        <h5 className="fw-bold mt-3">Clean Weather Cards</h5>
        <p>View results in beautifully designed, mobile-friendly weather cards.</p>
      </div>
    </div>

  </div>
</div>

    </div>
  );
}
