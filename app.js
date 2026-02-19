import { fetchCurrentWeather, fetchForecast } from "./api.js";
import { saveCity, loadCity } from "./storage.js";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const currentWeatherDiv = document.getElementById("currentWeather");
const forecastDiv = document.getElementById("forecast");
const loader = document.getElementById("loader");
const errorDiv = document.getElementById("error");

async function displayWeather(city) {
  try {
    loader.classList.remove("hidden");
    errorDiv.classList.add("hidden");

    const current = await fetchCurrentWeather(city);
    const forecast = await fetchForecast(city);

    showCurrentWeather(current);
    showForecast(forecast);

    saveCity(city);

  } catch (error) {
    errorDiv.textContent = error.message;
    errorDiv.classList.remove("hidden");
  } finally {
    loader.classList.add("hidden");
  }
}

function showCurrentWeather(data) {
  currentWeatherDiv.innerHTML = `
    <h2>${data.name}</h2>
    <p>Temperature: ${data.main.temp} °C</p>
    <p>Weather: ${data.weather[0].description}</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind Speed: ${data.wind.speed} m/s</p>
  `;
}

function showForecast(data) {
  forecastDiv.innerHTML = "";

  const dailyData = data.list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  dailyData.slice(0, 5).forEach(day => {
    const card = document.createElement("div");
    card.classList.add("forecast-card");
    card.innerHTML = `
      <p>${new Date(day.dt_txt).toLocaleDateString()}</p>
      <p>${day.main.temp} °C</p>
      <p>${day.weather[0].description}</p>
    `;
    forecastDiv.appendChild(card);
  });
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) displayWeather(city);
});

window.addEventListener("load", () => {
  displayWeather(loadCity());
});
