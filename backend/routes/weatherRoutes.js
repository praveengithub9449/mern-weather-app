const express = require("express");

const {
  getWeather,
  getHistory,
} = require("../controllers/weatherController");

const router = express.Router();

router.get("/:city", getWeather);

router.get("/history/all", getHistory);

module.exports = router;