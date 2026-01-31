const express = require("express");
const hotels = require("./hotels.json");

const app = express();

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    next();
});

app.get("/api/hotels", (req, res) => {
    const { city } = req.query;

    if(!city) {
        return res.json(hotels)
    }

    const filtered = hotels
    .filter(h => h.city.toLowerCase() === city.toLowerCase());

  res.json(filtered);
});

app.listen(5000, () =>
  console.log("API running on http://localhost:5000")
);
