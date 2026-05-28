const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weather-icon");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const weatherContent = document.getElementById("weather-content");
const forecastContainer = document.getElementById("forecast");
const themeToggle = document.getElementById("theme-toggle");
const toast = document.getElementById("toast");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();
    if (city !== "") {
      getWeather(city);
    }
  }
});

async function getWeather(city) {
  try {
    loading.classList.remove("hidden");
    weatherContent.classList.add("hidden");
    errorMessage.classList.add("hidden");
    const response = await fetch(
      `https://weather-app-fullstack-7iqm.onrender.com/weather/${city}`,
    );
    if (!response.ok) {
      throw new Error("Cidade não encontrada");
    }

    const data = await response.json();
    cityName.textContent = data.city;
    temperature.textContent = `${Math.round(data.temperature)}°C`;
    description.textContent = data.description;
    humidity.textContent = `${data.humidity}%`;
    wind.textContent = `${data.wind} km/h`;
    if (data.icon) {
      weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
    }
    forecastContainer.innerHTML = "";
    data.forecast.forEach((day) => {
      const card = document.createElement("div");
      card.classList.add("forecast-card");
      const date = new Date(day.date);
      const formattedDate = date.toLocaleDateString("pt-BR", {
        weekday: "short",
      });
      card.innerHTML = `
      <p>${formattedDate}</p>
      <img
      src=\"https://openweathermap.org/img/wn/${day.icon}@2x.png\">
      <p>${Math.round(day.temperature)}°C</p>`;
      forecastContainer.appendChild(card);
    });
    weatherContent.classList.remove("hidden");
    localStorage.setItem("lastCity", city);
  } catch (error) {
    errorMessage.textContent = error.message || "Erro ao buscar clima";
    errorMessage.classList.remove("hidden");
    console.error("Erro ao buscar clima:", error);
  } finally {
    loading.classList.add("hidden");
  }
}

function getUserLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const response = await fetch(
            `https://weather-app-fullstack-7iqm.onrender.com/location?lat=${lat}&lon=${lon}`,
          );
          const data = await response.json();
          if (data.length > 0) {
            const city = data[0].name;
            getWeather(city);
          }
        } catch (error) {
          console.error("Erro ao obter a localização", error);
        }
      },
      (error) => {
        console.error("Erro de geolocalização:", error);
      },
    );
  }
}

const lastCity = localStorage.getItem("lastCity");
if (lastCity) {
  getWeather(lastCity);
} else {
  getUserLocation();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "isLight" : "dark");
  showToast(`Tema ${isLight ? "claro" : "escuro"} ativado`);
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light-mode");
  themeToggle.textContent = "☀️";
}
