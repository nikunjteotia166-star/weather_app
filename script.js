const apiKey = "bf6c25d13088b7d97ae07c7bf4567a91";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    const errorMessage = document.getElementById("error-message");

    if (city === "") {
        errorMessage.innerText = "Please enter a city name.";
        return;
    }

    errorMessage.innerText = "";

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        const iconCode = data.weather[0].icon;

          document.getElementById("weather-icon").src =
         `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        document.getElementById("city-name").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temperature").innerText =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("weather").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerText =
            `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

        document.getElementById("feels-like").innerText =
            `${Math.round(data.main.feels_like)}°C`;

    } catch (error) {

        errorMessage.innerText =
            "❌ City not found. Please enter a valid city.";

        console.error(error);

    }
}