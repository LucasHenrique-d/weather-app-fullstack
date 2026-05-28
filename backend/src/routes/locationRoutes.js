const express = require("express");
const axios = require("axios");

const router = express.Router();

router.get("/location", async (req, res) => {
  try {
    const { lat, lon } = req.query;
    const response = await axios.get(
      `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${process.env.API_KEY}`,
    );
    const data = response.data;
    if (data.length === 0) {
      return res.status(404).json({ error: "Cidade não encontrada" });
    }
    res.json({
      city: data[0].name,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Erro ao buscar localização" });
  }
});

module.exports = router;
