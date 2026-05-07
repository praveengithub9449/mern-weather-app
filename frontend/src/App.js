import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);

  const searchWeather = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/weather/${city}`
      );

      setWeather(response.data);

      fetchHistory();
    } catch (error) {
      alert("City not found");
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/weather/history/all"
      );

      setHistory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button onClick={searchWeather}>Search</button>
        </div>

        {weather && <WeatherCard weather={weather} />}

        <div className="history">
          <h2>Search History</h2>

          {history.map((item) => (
            <p key={item._id}>{item.city}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;