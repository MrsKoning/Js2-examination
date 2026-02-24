import { useEffect, useState } from "react";
import "./weather.css";

function Weather({ city = "Nykvarn" }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const API_KEY = "1c724d342d0fa2698606f3b48b1e0ec3";
  const CITY = city;
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&lang=se&appid=${API_KEY}`;

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="weather-inline">Laddar väder...</div>;
  }
  if (error) {
    return (
      <div className="weather-inline error">
        Fel vid hämtning av väder: {error}
      </div>
    );
  }

  const icon = weather.weather[0].icon;
  const description = weather.weather[0].description;
  const temp = Math.round(weather.main.temp);

  return (
    <div className="weather-inline">
      <span className="city-name">{CITY}</span>
      <div className="weather-row">
        <img
          src={`https://openweathermap.org/img/wn/${icon}.png`}
          alt={description}
          className="weather-icon-small"
        />
        <span>{temp}°C</span>
        <span className="weather-desc">{description}</span>
      </div>
    </div>
  );
}

export default Weather;
