const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple Linear Regression function
function linearRegression(data) {
  const n = data.length;
  const sumX = data.reduce((a, b, i) => a + i, 0);
  const sumY = data.reduce((a, b) => a + b, 0);
  const sumXY = data.reduce((a, b, i) => a + i * b, 0);
  const sumXX = data.reduce((a, b, i) => a + i * i, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
}

// API: Predict future temperatures
app.post("/predict", (req, res) => {
  const { temps, futureDays } = req.body;

  if (!temps || temps.length === 0) {
    return res.status(400).json({ error: "No temperature data provided" });
  }

  const { slope, intercept } = linearRegression(temps);

  let predictions = [];
  let start = temps.length;

  for (let i = 0; i < futureDays; i++) {
    const x = start + i;
    const y = slope * x + intercept;
    predictions.push(y.toFixed(2));
  }

  res.json({ predictions });
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
