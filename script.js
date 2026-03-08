// Get elements
var cityInput  = document.getElementById("cityInput");
var searchBtn  = document.getElementById("searchBtn");
var loadingMsg = document.getElementById("loadingMsg");
var resultBox  = document.getElementById("resultBox");


// ── Fetch weather for a city ──────────────────────────────────────
// Uses wttr.in — completely FREE, no API key needed
function getWeather(city) {

  // Task 4: Show loading
  loadingMsg.textContent = "Loading...";
  loadingMsg.className = "";
  resultBox.style.display = "none";
  resultBox.innerHTML = "";

  var url = "https://wttr.in/" + encodeURIComponent(city) + "?format=j1";

  fetch(url)
    .then(function(response) {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(function(data) {

      // Task 4: Remove loading
      loadingMsg.textContent = "";

      // Get weather details from response
      var current     = data.current_condition[0];
      var area        = data.nearest_area[0];
      var cityName    = area.areaName[0].value;
      var country     = area.country[0].value;
      var tempC       = current.temp_C;
      var description = current.weatherDesc[0].value;
      var humidity    = current.humidity;
      var windKmph    = current.windspeedKmph;

      // Task 7: Save last searched city
      localStorage.setItem("lastCity", city);

      // Task 3: Display weather info
      resultBox.style.display = "block";
      resultBox.innerHTML =
        "<h2>" + cityName + ", " + country + "</h2>" +
        "<p>🌡️ Temperature: " + tempC + " °C</p>" +
        "<p>🌤️ Weather: "     + description + "</p>" +
        "<p>💧 Humidity: "    + humidity + "%</p>" +
        "<p>💨 Wind Speed: "  + windKmph + " km/h</p>";
    })
    // Task 5: Error handling
    .catch(function() {
      loadingMsg.textContent = "City not found. Please check the name.";
      loadingMsg.className = "error";
    });
}


// ── Task 2: Search button click ───────────────────────────────────
searchBtn.addEventListener("click", function() {
  var city = cityInput.value.trim();
  if (city === "") {
    alert("Please enter a city name!");
    return;
  }
  getWeather(city);
});


// ── Task 6: Enter key support ─────────────────────────────────────
cityInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});


// ── Task 7: Load last searched city on page load ──────────────────
window.addEventListener("load", function() {
  var lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    cityInput.value = lastCity;
    getWeather(lastCity);
  }
});
