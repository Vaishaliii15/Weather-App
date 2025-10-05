const apiKey = "10ed72a4956bcf8f75f39696cfc97b56"; 

const placeInput = document.getElementById("place");
const searchBtn = document.getElementById("searchbtn");

const locationEl = document.getElementById("location");
const tempEl = document.getElementById("temp");
const weatherEl = document.getElementById("weather");
const humidEl = document.getElementById("humid");
const windEl = document.getElementById("wind");
const dateTimeEl = document.getElementById("date-time");
const weatherIcon = document.getElementById("weather-icon");

const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const weatherInfo = document.getElementById("weather-info");

searchBtn.addEventListener("click", () => {
  const location = placeInput.value.trim();
  if (!location) {
    showError("Please enter a location.");
    return;
  }
  fetchWeather(location);
});

async function fetchWeather(location) {
  showLoading(true);
  clearError();
  weatherInfo.classList.add("hidden");
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        location
      )}&units=metric&appid=${apiKey}`
    );

    if (!response.ok) {
      throw new Error("Location not found.");
    }

    const data = await response.json();

    displayWeather(data);
  } catch (error) {
    showError(error.message);
  } finally {
    showLoading(false);
  }
}

function displayWeather(data) {
  const { name, sys, main, weather, wind, timezone } = data;
  const localDate = new Date(
    Date.now() + timezone * 1000 - new Date().getTimezoneOffset() * 60000
  );
  locationEl.textContent = `${name}, ${sys.country}`;
  dateTimeEl.textContent = `Local Time: ${localDate.toLocaleString()}`;

  tempEl.textContent = `Temperature: ${main.temp.toFixed(1)}°C`;
  weatherEl.textContent = `Condition: ${weather[0].description}`;
  humidEl.textContent = `Humidity: ${main.humidity}%`;
  windEl.textContent = `Wind Speed: ${wind.speed} m/s`;

  weatherIcon.src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
  weatherIcon.alt = weather[0].description;

  weatherInfo.classList.remove("hidden");
}

function showLoading(show) {
  loadingEl.classList.toggle("hidden", !show);
}

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.classList.remove("hidden");
}

function clearError() {
  errorEl.textContent = "";
  errorEl.classList.add("hidden");
}
