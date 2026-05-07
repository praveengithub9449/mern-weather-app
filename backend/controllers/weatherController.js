const axios = require("axios");
const SearchHistory = require("../models/SearchHistory");

const getWeather = async (req, res) => {
  try {
    const city = req.params.city;

    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`;

    const response = await axios.get(weatherURL);

    await SearchHistory.create({ city });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      message: "City not found",
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const history = await SearchHistory.find().sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching history",
    });
  }
};

module.exports = {
  getWeather,
  getHistory,
};