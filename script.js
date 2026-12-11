const cityInput = document.getElementById("cityInput");

async function getWeather() {
    const city = cityInput.value.trim();
    const error = document.getElementById("error");
    const card = document.getElementById("weatherCard");

    error.textContent = "";

    if (city === "") {
        error.textContent = "Please enter a city name!";
        return;
    }

    try {
        error.textContent = "Loading...";
        
        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Unable to fetch city data.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        // Fetch weather data
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        // Weather condition
        const conditions = {
            0: "Clear Sky",
            1: "Mainly Clear",
            2: "Partly Cloudy",
            3: "Overcast",
            45: "Foggy",
            48: "Foggy",
            51: "Light Drizzle",
            61: "Rainy",
            63: "Moderate Rain",
            65: "Heavy Rain",
            71: "Snowfall",
            80: "Rain Showers",
            95: "Thunderstorm"
        };

        const icons = {
            0: "☀️",
            1: "🌤️",
            2: "⛅",
            3: "☁️",
            45: "🌫️",
            48: "🌫️",
            51: "🌦️",
            61: "🌧️",
            63: "🌧️",
            65: "⛈️",
            71: "❄️",
            80: "🌦️",
            95: "⛈️"
        };

        // Dynamic DOM update
        document.getElementById("cityName").textContent =
            `${location.name}, ${location.country}`;

        document.getElementById("temperature").textContent =
            `${current.temperature_2m}°C`;

        document.getElementById("humidity").textContent =
            `${current.relative_humidity_2m}%`;

        document.getElementById("wind").textContent =
            `${current.wind_speed_10m} km/h`;

        document.getElementById("condition").textContent =
            conditions[current.weather_code] || "Weather Update";

        document.getElementById("weatherIcon").textContent =
            icons[current.weather_code] || "🌤️";

        card.style.display = "block";
        error.textContent = "";

    } catch (err) {
        card.style.display = "none";
        error.textContent = err.message;
    }
}

// Search using Enter key
cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

// Initial card hidden
document.getElementById("weatherCard").style.display = "none";