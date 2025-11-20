"use client";
import { useState, useEffect } from "react";
import "./weather.css";

export default function WeatherPage() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  // Static Weather Data + Rain Prediction
  const cityWeatherData = {
    Erode: {
      name: "Erode",
      temp: 32,
      humidity: 45,
      wind: 2.4,
      description: "Clear & Sunny",
      icon: "01d",
      bg: "sunny.jpg",
      rainChance: 5,
      rainAmount: 0,
    },
    Chennai: {
      name: "Chennai",
      temp: 30,
      humidity: 70,
      wind: 3.1,
      description: "Cloudy Skies",
      icon: "03d",
      bg: "cloudy.jpg",
      rainChance: 40,
      rainAmount: 1.2,
    },
    Coimbatore: {
      name: "Coimbatore",
      temp: 24,
      humidity: 82,
      wind: 1.9,
      description: "Rain Showers",
      icon: "09d",
      bg: "rain.jpg",
      rainChance: 80,
      rainAmount: 6.5,
    },
    Bangalore: {
      name: "Bangalore",
      temp: 22,
      humidity: 60,
      wind: 2.2,
      description: "Foggy Morning",
      icon: "50d",
      bg: "fog.jpg",
      rainChance: 20,
      rainAmount: 0.4,
    },
    Mumbai: {
      name: "Mumbai",
      temp: 28,
      humidity: 75,
      wind: 4.0,
      description: "Light Rainfall",
      icon: "10d",
      bg: "rain.jpg",
      rainChance: 65,
      rainAmount: 3.1,
    },
  };

  useEffect(() => {
    if (city === "") return setWeather(null);
    setWeather(cityWeatherData[city]);
  }, [city]);

  const bgImage = weather
    ? `/weather-bg/${weather.bg}`
    : `/weather-bg/default.jpg`;

  return (
    <div
      key={city}
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "0.8s ease-in-out",
      }}
    >
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg px-3">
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

      {/* Select City */}
      <div className="container text-center mt-5">
        <h2 className="fw-bold text-primary shadow-text navheader">
          Select a City
        </h2>

        <select
          className="form-select mt-4 shadow-lg"
          style={{ maxWidth: "400px", margin: "auto" }}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">-- Choose City --</option>
          <option value="Erode">Erode</option>
          <option value="Chennai">Chennai</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Mumbai">Mumbai</option>
        </select>
      </div>

      {/* Weather Card */}
      {weather && (
        <div className="container mt-5">
          <div className="weather-card mx-auto">
            <h2 className="fw-bold">{weather.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
              className="weather-icon"
              alt="icon"
            />

            <h1 className="display-3 fw-bold temp-text">
              {weather.temp}°C
            </h1>

            <p className="lead mb-4">{weather.description}</p>

            {/* Extra Info */}
            <div className="d-flex justify-content-between px-4 mt-4">
              <div>
                <p className="m-0"><strong>Humidity</strong></p>
                <p className="value-text">{weather.humidity}%</p>
              </div>

              <div>
                <p className="m-0"><strong>Wind</strong></p>
                <p className="value-text">{weather.wind} m/s</p>
              </div>
            </div>

            {/* Rain Prediction Section */}
            <div className="rain-box mt-4 p-3">
              <h5 className="fw-bold mb-2">🌧 Rain Prediction</h5>
              
              <p className="m-0">
                <strong>Chance:</strong> {weather.rainChance}% 
              </p>

              <p className="m-0">
                <strong>Expected Rain:</strong> {weather.rainAmount} mm today
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style>{`
        .weather-card {
          max-width: 430px;
          padding: 30px;
          text-align: center;
          border-radius: 25px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          animation: fadeInUp 0.7s ease-in-out;
        }

        .weather-icon {
          width: 130px;
          animation: float 3s ease-in-out infinite;
        }

        .rain-box {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 15px;
          border: 1px solid rgba(255,255,255,0.4);
        }

        .temp-text {
          color: #007bff;
          text-shadow: 0 0 10px rgba(0, 123, 255, 0.4);
        }

        .value-text {
          font-size: 18px;
          font-weight: bold;
          color: #333;
          margin-top: 5px;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
}



// "use client";
// import { useState } from "react";
// import "./weather.css";

// export default function WeatherPage() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);
//   const [news, setNews] = useState([]);

//   const WEATHER_API = "f510e44eb870c3795ac553f28ef1e5da"; // OpenWeatherMap
//   const NEWS_API = "3c1a420a9794414fac1eff0872d7bd6e"; // NewsAPI

//   // Fetch Live Weather
//   const getWeather = async () => {
//     if (!city) return;

//     try {
//       const res = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API}&units=metric`
//       );
//       const data = await res.json();
//       setWeather(data);

//       getNews(city);
//     } catch (error) {
//       console.log("Weather Fetch Error:", error);
//     }
//   };

//   // Fetch Live Climate News
//   const getNews = async (cityName) => {
//     try {
//       const res = await fetch(
//         `https://newsapi.org/v2/everything?q=${cityName} weather OR climate OR rainfall&apiKey=${NEWS_API}`
//       );
//       const data = await res.json();
//       setNews(data.articles.slice(0, 5)); // Show 5 news
//     } catch (error) {
//       console.log("News Fetch Error:", error);
//     }
//   };

//   return (
//     <div className="weather-container">

//       {/* Navbar */}
//       <nav className="navbar navbar-expand-lg px-3">
//         <a className="navbar-brand fw-bold text-info navicon">WeatherApp</a>
//         <ul className="navbar-nav ms-auto">
//           <li className="nav-item mx-2">
//             <button className="navbarbutton">
//               <a className="nav-link" href="/">Home</a>
//             </button>
//           </li>
//           <li className="nav-item mx-2">
//             <button className="navbarbutton">
//               <a className="nav-link" href="/weather-news">Weather News</a>
//             </button>
//           </li>
//         </ul>
//       </nav>

//       {/* City Input */}
//       <div className="container text-center mt-5">
//         <h2 className="fw-bold text-primary shadow-text navheader">
//           Search City Weather
//         </h2>

//         <input
//           type="text"
//           className="form-control mt-4 shadow-lg"
//           placeholder="Enter any city"
//           style={{ maxWidth: "400px", margin: "auto" }}
//           value={city}
//           onChange={(e) => setCity(e.target.value)}
//         />

//         <button className="search-btn mt-3" onClick={getWeather}>
//           Get Weather Info
//         </button>
//       </div>

//       {/* Weather Card */}
//       {weather && (
//         <div className="container mt-5">
//           <div className="weather-card mx-auto">

//             <h2 className="fw-bold">{weather.name}</h2>

//             <img
//               src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
//               className="weather-icon"
//             />

//             <h1 className="display-3 fw-bold temp-text">
//               {weather.main.temp}°C
//             </h1>

//             <p className="lead mb-4">
//               {weather.weather[0].description}
//             </p>

//             <div className="d-flex justify-content-between px-4">
//               <div>
//                 <p><strong>Humidity</strong></p>
//                 <p className="value-text">{weather.main.humidity}%</p>
//               </div>
//               <div>
//                 <p><strong>Wind</strong></p>
//                 <p className="value-text">{weather.wind.speed} m/s</p>
//               </div>
//             </div>

//           </div>
//         </div>
//       )}

//       {/* News Section */}
//       {news.length > 0 && (
//         <div className="container mt-5 news-container">
//           <h3 className="text-center fw-bold text-light">Live Climate & Weather News</h3>

//           {news.map((item, index) => (
//             <div key={index} className="news-card">
//               <h5>{item.title}</h5>
//               <p>{item.description}</p>
//               <a href={item.url} target="_blank">Read Full Article →</a>
//             </div>
//           ))}
//         </div>
//       )}

//     </div>
//   );
// }
