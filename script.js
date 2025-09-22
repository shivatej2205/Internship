async function getPrediction() {
  const dataInput = document.getElementById("dataInput").value;
  const days = parseInt(document.getElementById("daysInput").value);

  if (!dataInput || !days) {
    alert("Please enter data and number of days");
    return;
  }

  const temps = dataInput.split(",").map(t => parseFloat(t.trim()));

  const response = await fetch("http://localhost:3000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ temps, futureDays: days })
  });

  const result = await response.json();
  const output = document.getElementById("result");
  output.innerHTML = "";

  if (result.predictions) {
    result.predictions.forEach((temp, i) => {
      output.innerHTML += `<li>Day ${i + 1}: ${temp}°C</li>`;
    });
  } else {
    output.innerHTML = "<li>Error in prediction</li>";
  }
}
