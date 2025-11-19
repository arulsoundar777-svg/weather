// "use client";
// import './radar.css'

// export default function WeatherRadar() {
//   return (
//     <div style={{ height: "100vh", width: "100%" }}>
//         {/* Navbar */}
//       <nav className="navbar navbar-expand-lg  px-3">
//         <a className="navbar-brand fw-bold text-info navicon nav-link" href="/">WeatherApp</a>
//         <ul className="navbar-nav ms-auto">
//           <li className="nav-item mx-2">
//             <button className="navbarbutton">            
//               <a className="nav-link" href="/radar">Radar Map</a>
// </button>
//           </li>
//           <li className="nav-item mx-2">
//             <button className="navbarbutton">
//             {/* <a className="nav-link" href="/weather">Weather News</a> */}
//             <a className="nav-link" href="/weather-news">Weather News</a>


//             </button>
//           </li>
//         </ul>
//       </nav>
//       <iframe
//         src="https://www.rainviewer.com/map.html?loc=11.0,78.0,6&oFa=0&oC=1&oU=0&oCS=1&oF=1"
//         width="100%"
//         height="100%"
//         frameBorder="0"
//         style={{ border: 0 }}
//         allowFullScreen
//       ></iframe>
//     </div>
//   );
// }



"use client";

export default function WeatherRadar() {
  return (
    <div className="radar-page">
      {/* NAVBAR */}
      <nav className="radar-nav">
        <a href="/" className="radar-brand ">WeatherApp</a>

        <div className="radar-links">
          {/* <a href="/" className="radar-link">Home</a> */}
          <a href="/weather" className="radar-link">Weather</a>
          <a href="/weather-news" className="radar-link">News</a>
          <a href="/radar" className="radar-link active">Radar</a>
        </div>
      </nav>

      {/* RADAR FRAME */}
      <div className="radar-container">
        <iframe
          src="https://www.rainviewer.com/map.html?loc=11.0,78.0,6&oFa=0&oC=1&oU=0&oCS=1&oF=1"
          width="100%"
          height="100%"
          style={{ border: "none" }}
          allowFullScreen
        ></iframe>
      </div>

      {/* FOOTER */}
      <footer className="radar-footer">
        <small>Live Radar Powered by RainViewer.com</small>
      </footer>

      {/* STYLES */}
      <style jsx>{`
        .radar-page {
          width: 100%;
          height: 100vh;
          display: flex;
          flex-direction: column;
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
          font-family: Arial;
        }

        .radar-brand {
        font-size: 22px;
        font-weight: bold;
        text-decoration: none;
        color: #ccc;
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
        }

        .radar-link:hover,
        .radar-link.active {
          color: #4da6ff;
        }

        .radar-container {
          flex: 1;
          width: 100%;
          height: calc(100vh - 120px);
        }

        .radar-footer {
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1b1f24;
          color: #ddd;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}
