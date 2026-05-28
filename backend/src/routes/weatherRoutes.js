const express = require("express");

const router = express.Router();

const { getWeatherByCity } = require("../services/weatherService");

router.get("/:city", getWeatherByCity);

module.exports = router;
