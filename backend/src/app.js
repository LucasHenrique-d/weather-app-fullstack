const express = require("express");

const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors({ origin: "*" }));

const weatherRoutes = require("./routes/weatherRoutes");

app.use("/weather", weatherRoutes);

app.get("/", (req, res) => {
  res.json({
    mensagem: "API Weather funcionando!",
  });
});

module.exports = app;

const locationRoutes = require("./routes/locationRoutes");
app.use("/", locationRoutes);
