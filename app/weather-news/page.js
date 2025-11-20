

"use client";
import { useEffect, useState } from "react";
import "./news.css";

export default function WeatherNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Your API Key
  const API =
    "https://newsdata.io/api/1/news?apikey=pub_fe23696ac4944598b1a3e798b99d7c7e&q=weather%20rain%20storm%20cyclone%20flood&language=en";

  // Remove duplicate articles by title
  function removeDuplicates(list) {
    const seen = new Set();
    return list.filter((item) => {
      const title = (item.title || "").trim();
      if (!title) return false;
      if (seen.has(title)) return false;
      seen.add(title);
      return true;
    });
  }

  // Normalize API data
  function normalizeItems(items) {
    return items.map((it) => ({
      title: it.title || "Untitled",
      description: it.description || "",
      image: it.image_url || it.image || null,
      link: it.link || it.url || "#",
      pubDate: it.pubDate || it.pub_date || "",
      source: it.source_id || it.source || "",
    }));
  }

  async function loadNews() {
    try {
      setLoading(true);
      const res = await fetch(API);
      const data = await res.json();

      const raw = Array.isArray(data?.results)
        ? data.results
        : Array.isArray(data?.articles)
        ? data.articles
        : [];

      const unique = removeDuplicates(raw);
      const normalized = normalizeItems(unique);

      // ⭐ LIMIT TO 10 NEWS ITEMS ⭐
      setNews(normalized.slice(0, 10));
    } catch (err) {
      console.error("Error fetching news:", err);
      setNews([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNews();

    const interval = setInterval(() => {
      loadNews();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="wn-page">
      <nav className="wn-nav">
        {/* <div className="wn-brand nav-link" href="/">WeatherApp</div> */}
        <a className="navbar-brand fw-bold text-info navicon wn-brand nav-link" href="/">WeatherApp</a>

        <div className="wn-links">
          <a href="/radar" className="wn-link">Radar Map</a>
          <a href="/weather" className="wn-link">Weather</a>

          <a href="/feedback" className="wn-link">Feedback</a>
          <a href="/feedback/manage" className="wn-link">Reviews</a>

        </div>
      </nav>

      <header className="wn-hero">
        <h1 className="wn-title">🌦 Latest Weather & Climate News</h1>
        <p className="wn-sub">
          Real-time updates on storms, rainfall, cyclones, floods and climate alerts — auto-refreshing.
        </p>
      </header>

      {/* 🔥 NEWS TICKER */}
      <div className="wn-ticker-wrap">
        <div className="wn-ticker">
          {news.length === 0 ? (
            <span className="wn-ticker-item">No headlines available</span>
          ) : (
            news.slice(0, 10).map((n, i) => (
              <span className="wn-ticker-item" key={i}>
                🔸 {n.title}
              </span>
            ))
          )}
        </div>
      </div>

      {/* Loader */}
      {loading && (
        <div className="wn-loader-wrap">
          <div className="wn-loader" />
          <div className="wn-loader-text">Fetching latest headlines...</div>
        </div>
      )}

      {/* GRID */}
      <main className="wn-grid-wrap">
        <div className="wn-grid">
          {news.length === 0 && !loading ? (
            <div className="wn-empty">No weather news found right now.</div>
          ) : (
            news.slice(0, 10).map((item, idx) => (
              <article className="wn-card" key={item.link || idx}>
                <div className="wn-card-media">
                  {item.image ? (
                    <img src={item.image} alt={item.title} loading="lazy" />
                  ) : (
                    <div className="wn-card-fallback" />
                  )}
                </div>

                <div className="wn-card-body">
                  <h3 className="wn-card-title">{item.title}</h3>
                  <p className="wn-card-desc">{item.description}</p>

                  <div className="wn-card-meta">
                    <span className="wn-card-source">{item.source}</span>
                    {item.pubDate && (
                      <span className="wn-card-date">
                        {new Date(item.pubDate).toLocaleString()}
                      </span>
                    )}
                  </div>

                  <a
                    className="wn-read-btn"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read Full Article →
                  </a>
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      <footer className="wn-footer">
        <small>Data provided by NewsData.io • Auto-refresh every 30s</small>
      </footer>
    </div>
  );
}
