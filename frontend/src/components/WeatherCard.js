import React from "react";

function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <h1>{weather.main.temp}°C</h1>

      <p>{weather.weather[0].main}</p>

      <div className="details">
        <div>
          <span>Humidity</span>
          <h3>{weather.main.humidity}%</h3>
        </div>

        <div>
          <span>Wind</span>
          <h3>{weather.wind.speed} km/h</h3>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;