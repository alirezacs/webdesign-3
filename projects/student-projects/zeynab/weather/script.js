
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    try {
        document.getElementById("description").textContent = "Loading...";

        // Find city coordinates
        const cityResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const cityData = await cityResponse.json();

        if (!cityData.results || cityData.results.length === 0) {
            alert("City not found!");
            return;
        }

        const location = cityData.results[0];

        // Get current weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        const weatherData = await weatherResponse.json();
        const weather = weatherData.current;

        document.getElementById("cityName").textContent =
            location.name;

        document.getElementById("temperature").textContent =
            Math.round(weather.temperature_2m) + "°C";

        document.getElementById("humidity").textContent =
            weather.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            weather.wind_speed_10m + " km/h";

        const code = weather.weather_code;
        let description = "Cloudy";
        let icon = "☁️";

        if (code === 0) {
            description = "Clear sky";
            icon = "☀️";
        } else if (code <= 3) {
            description = "Partly cloudy";
            icon = "🌤️";
        } else if (code <= 48) {
            description = "Foggy";
            icon = "🌫️";
        } else if (code <= 67) {
            description = "Rainy";
            icon = "🌧️";
        } else if (code <= 77) {
            description = "Snowy";
            icon = "❄️";
        } else if (code <= 82) {
            description = "Rain showers";
            icon = "🌦️";
        } else if (code <= 86) {
            description = "Snow showers";
            icon = "🌨️";
        } else {
            description = "Thunderstorm";
            icon = "⛈️";
        }

        document.getElementById("description").textContent =
            description;

        document.getElementById("weatherIcon").textContent =
            icon;

    } catch (error) {
        alert("Something went wrong. Check your internet connection.");
        document.getElementById("description").textContent =
            "Weather unavailable";
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

