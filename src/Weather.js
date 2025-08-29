import React, { useState } from "react";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [weatherConditions, setWeatherConditions] = useState({});

  function showConditions(response) {
    setLoaded(true);

    setWeatherConditions({
      temperature: response.data.main.temp,
      description: response.data.weather[0].description,
      humidity: response.data.main.temp,
      wind: response.data.wind.speed,
      icon: `http://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    let apiKey = "bc5ca568ee2d7c71357ca430a3ff8705";
    let units = "metric";
    let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${units}`;
    axios.get(apiUrl).then(showConditions);
  }

  function updateCity(event) {
    setCity(event.target.value);
  }

  let header = (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="search"
        placeholder="Enter a city"
        required
        className="search-form-input"
        onChange={updateCity}
      />
      <input type="submit" value="Search" className="search-form-button" />
    </form>
  );

  let footer = (
    <div className="footer">
      <p>
        This project was coded by{" "}
        <a
          href="https://github.com/jdmpintado"
          target="_blank"
          rel="noreferrer"
        >
          Jéssica Pintado
        </a>
        , is{" "}
        <a
          href="#"
          target="_blank"
          rel="noreferrer"
        >
          open-sourced on GitHub
        </a>{" "}
        and is{" "}
        <a
          href="#"
          target="_blank"
          rel="noreferrer"
        >
          hosted on Netlify
        </a>
        .
      </p>
    </div>
  );

  if (loaded) {
    return (
      <div>
        {header}
        <main className="weather-conditions">
          <h2>{city}</h2>
          <ul>
            <li>
              <strong>Temperature:</strong>{" "}
              {Math.round(weatherConditions.temperature)}ºC
            </li>
            <li>
              <strong>Description:</strong> {weatherConditions.description}
            </li>
            <li>
              <strong>Humidity:</strong>{" "}
              {Math.round(weatherConditions.humidity * 10) / 10}%
            </li>
            <li>
              <strong>Wind:</strong>{" "}
              {Math.round(weatherConditions.wind * 10) / 10}km/h
            </li>
            <li>
              <img
                src={weatherConditions.icon}
                alt={weatherConditions.description}
              />
            </li>
          </ul>
        </main>
        {footer}
      </div>
    );
  } else {
    return (
      <div>
        {header}
        {footer}
      </div>
    );
  }
}
