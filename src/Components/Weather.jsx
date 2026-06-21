import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const API_KEY = "90518e2dc17743519c2143157262106";

    const getWeather = async () => {
        if (!city.trim()) {
            setError("Please enter a city name");
            setWeather(null);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
            );

            setWeather(response.data);
        } catch (err) {
            setError("City not found!");
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="weather-container">
            <h1>🌤 Weather Report</h1>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Enter City Name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && getWeather()}
                />

                <button onClick={getWeather}>
                    Search
                </button>
            </div>

            {loading && (
                <p
                    style={{
                        color: "#4f46e5",
                        fontWeight: "bold",
                        marginTop: "15px",
                    }}
                >
                    🔄 Loading weather data...
                </p>
            )}

            {error && <p className="error">{error}</p>}

            {weather && (
                <div className="weather-card">

    <img
        src={weather.current.condition.icon}
        alt="weather icon"
    />

    <h2>{weather.location.name}</h2>

    <h3>{weather.current.temp_c}°C</h3>

    <p>
        <strong>Condition:</strong>{" "}
        {weather.current.condition.text}
    </p>

    <p>
        <strong>Humidity:</strong>{" "}
        {weather.current.humidity}%
    </p>

    <p>
        <strong>Wind Speed:</strong>{" "}
        {weather.current.wind_kph} km/h
    </p>

    <p>
        <strong>Local Time:</strong>{" "}
        {weather.location.localtime}
    </p>

    <p>
        <strong>Country:</strong>{" "}
        {weather.location.country}
    </p>

</div>
            )}
        </div>
    );
};

export default Weather;