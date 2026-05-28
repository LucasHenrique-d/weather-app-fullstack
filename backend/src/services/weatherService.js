const axios = require("axios");

async function getWeatherByCity(req, res) {
  try {
    const city = req.params.city;
    const apiKey = process.env.API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
    const [currentWeatherResponse, forecastResponse] = await Promise.all([
      axios.get(url),
      axios.get(forecastUrl),
    ]);
    const currentData = currentWeatherResponse.data;
    const forecastData = forecastResponse.data;
    const dailyForecast = forecastData.list
      .filter((item) => item.dt_txt.includes("12:00:00"))
      .slice(0, 5);
    res.json({
      city: currentData.name,
      temperature: currentData.main.temp,
      description: currentData.weather[0].description,
      humidity: currentData.main.humidity,
      wind: currentData.wind.speed,
      icon: currentData.weather[0].icon,
      forecast: dailyForecast.map((day) => ({
        date: day.dt_txt,
        temperature: day.main.temp,
        description: day.weather[0].description,
        icon: day.weather[0].icon,
      })),
    });
  } catch (error) {
    console.error("Erro ao buscar clima:", error);
    res.status(500).json({ erro: "Erro ao buscar clima" });
  }
}

module.exports = {
  getWeatherByCity,
};
