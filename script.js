// 1. Static weather dataset for Kenyan towns (stored in Celsius)
const kenyaWeatherData = {
  Nairobi: {
    elevation: "1,795 m",
    current: {
      tempC: 22,
      condition: "Partly Cloudy",
      humidity: 62,
      wind: "14 km/h",
    },
    weekly: [
      { day: "Monday", condition: "Partly Cloudy", rain: "20%", lowC: 14, highC: 24 },
      { day: "Tuesday", condition: "Light Rain", rain: "60%", lowC: 13, highC: 21 },
      { day: "Wednesday", condition: "Sunny", rain: "10%", lowC: 13, highC: 25 },
      { day: "Thursday", condition: "Partly Cloudy", rain: "25%", lowC: 14, highC: 23 },
      { day: "Friday", condition: "Rainy", rain: "75%", lowC: 12, highC: 20 },
      { day: "Saturday", condition: "Cloudy", rain: "30%", lowC: 13, highC: 22 },
      { day: "Sunday", condition: "Sunny", rain: "10%", lowC: 14, highC: 25 },
    ],
  },
  Mombasa: {
    elevation: "50 m",
    current: {
      tempC: 31,
      condition: "Sunny",
      humidity: 74,
      wind: "19 km/h",
    },
    weekly: [
      { day: "Monday", condition: "Sunny", rain: "10%", lowC: 24, highC: 32 },
      { day: "Tuesday", condition: "Sunny", rain: "15%", lowC: 25, highC: 33 },
      { day: "Wednesday", condition: "Partly Cloudy", rain: "25%", lowC: 24, highC: 31 },
      { day: "Thursday", condition: "Light Rain", rain: "50%", lowC: 23, highC: 29 },
      { day: "Friday", condition: "Partly Cloudy", rain: "20%", lowC: 24, highC: 31 },
      { day: "Saturday", condition: "Sunny", rain: "10%", lowC: 25, highC: 32 },
      { day: "Sunday", condition: "Sunny", rain: "10%", lowC: 25, highC: 33 },
    ],
  },
  Kisumu: {
    elevation: "1,131 m",
    current: {
      tempC: 27,
      condition: "Thunderstorms",
      humidity: 78,
      wind: "12 km/h",
    },
    weekly: [
      { day: "Monday", condition: "Thunderstorms", rain: "80%", lowC: 18, highC: 28 },
      { day: "Tuesday", condition: "Rainy", rain: "70%", lowC: 18, highC: 27 },
      { day: "Wednesday", condition: "Partly Cloudy", rain: "30%", lowC: 19, highC: 29 },
      { day: "Thursday", condition: "Sunny", rain: "15%", lowC: 19, highC: 30 },
      { day: "Friday", condition: "Light Rain", rain: "55%", lowC: 18, highC: 28 },
      { day: "Saturday", condition: "Thunderstorms", rain: "85%", lowC: 17, highC: 26 },
      { day: "Sunday", condition: "Partly Cloudy", rain: "25%", lowC: 18, highC: 29 },
    ],
  },
  Nakuru: {
    elevation: "1,850 m",
    current: {
      tempC: 23,
      condition: "Sunny",
      humidity: 55,
      wind: "15 km/h",
    },
    weekly: [
      { day: "Monday", condition: "Sunny", rain: "10%", lowC: 11, highC: 25 },
      { day: "Tuesday", condition: "Partly Cloudy", rain: "20%", lowC: 12, highC: 24 },
      { day: "Wednesday", condition: "Light Rain", rain: "45%", lowC: 11, highC: 22 },
      { day: "Thursday", condition: "Partly Cloudy", rain: "20%", lowC: 10, highC: 23 },
      { day: "Friday", condition: "Sunny", rain: "10%", lowC: 11, highC: 25 },
      { day: "Saturday", condition: "Sunny", rain: "5%", lowC: 11, highC: 26 },
      { day: "Sunday", condition: "Cloudy", rain: "30%", lowC: 12, highC: 23 },
    ],
  },
  Eldoret: {
    elevation: "2,090 m",
    current: {
      tempC: 19,
      condition: "Cloudy",
      humidity: 68,
      wind: "16 km/h",
    },
    weekly: [
      { day: "Monday", condition: "Cloudy", rain: "35%", lowC: 10, highC: 21 },
      { day: "Tuesday", condition: "Rainy", rain: "75%", lowC: 9, highC: 19 },
      { day: "Wednesday", condition: "Light Rain", rain: "50%", lowC: 10, highC: 20 },
      { day: "Thursday", condition: "Partly Cloudy", rain: "20%", lowC: 9, highC: 22 },
      { day: "Friday", condition: "Sunny", rain: "10%", lowC: 9, highC: 23 },
      { day: "Saturday", condition: "Partly Cloudy", rain: "25%", lowC: 10, highC: 21 },
      { day: "Sunday", condition: "Rainy", rain: "65%", lowC: 10, highC: 19 },
    ],
  },
  Nyeri: {
    elevation: "1,759 m",
    current: {
      tempC: 20,
      condition: "Light Rain",
      humidity: 72,
      wind: "11 km/h",
    },
    weekly: [
      { day: "Monday", condition: "Light Rain", rain: "60%", lowC: 12, highC: 21 },
      { day: "Tuesday", condition: "Cloudy", rain: "40%", lowC: 12, highC: 20 },
      { day: "Wednesday", condition: "Partly Cloudy", rain: "20%", lowC: 11, highC: 22 },
      { day: "Thursday", condition: "Sunny", rain: "10%", lowC: 11, highC: 23 },
      { day: "Friday", condition: "Light Rain", rain: "55%", lowC: 12, highC: 21 },
      { day: "Saturday", condition: "Rainy", rain: "70%", lowC: 11, highC: 19 },
      { day: "Sunday", condition: "Partly Cloudy", rain: "25%", lowC: 12, highC: 22 },
    ],
  },
};

// 2. Application state
let selectedTown = "Nairobi";
let currentUnit = "C";

// 3. DOM elements
const townSelect = document.getElementById("town-select");
const feedbackTownSelect = document.getElementById("feedback-town");
const btnCelsius = document.getElementById("btn-celsius");
const btnFahrenheit = document.getElementById("btn-fahrenheit");

const currentTownName = document.getElementById("current-town-name");
const currentCondition = document.getElementById("current-condition");
const currentIcon = document.getElementById("current-icon");
const currentTemp = document.getElementById("current-temp");
const currentHumidity = document.getElementById("current-humidity");
const currentWind = document.getElementById("current-wind");
const currentElevation = document.getElementById("current-elevation");

const forecastCardsContainer = document.getElementById("forecast-cards-container");
const weeklyTableBody = document.getElementById("weekly-table-body");
const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");

// 4. Map weather conditions to icons
function getWeatherIcon(condition) {
  const iconMap = {
    Sunny: "☀️",
    "Partly Cloudy": "⛅",
    Cloudy: "☁️",
    "Light Rain": "🌦️",
    Rainy: "🌧️",
    Thunderstorms: "⛈️",
  };

  return iconMap[condition] || "🌤️";
}

// 5. Format temperatures in Celsius or Fahrenheit
function formatTemp(tempC) {
  if (currentUnit === "F") {
    const tempF = Math.round((tempC * 9) / 5 + 32);
    return `${tempF}°F`;
  }

  return `${tempC}°C`;
}

// 6. Populate town dropdowns
function populateTownDropdowns() {
  const towns = Object.keys(kenyaWeatherData);

  towns.forEach((town) => {
    townSelect.add(new Option(town, town));
    feedbackTownSelect.add(new Option(town, town));
  });
}

// 7. Render the dashboard
function renderDashboard() {
  const data = kenyaWeatherData[selectedTown];
  if (!data) return;

  currentTownName.textContent = selectedTown;
  currentCondition.textContent = data.current.condition;
  currentIcon.textContent = getWeatherIcon(data.current.condition);
  currentTemp.textContent = formatTemp(data.current.tempC);
  currentHumidity.textContent = `${data.current.humidity}%`;
  currentWind.textContent = data.current.wind;
  currentElevation.textContent = data.elevation;

  feedbackTownSelect.value = selectedTown;

  const threeDayForecast = data.weekly.slice(0, 3);
  forecastCardsContainer.innerHTML = threeDayForecast
    .map(
      (item) => `
        <article class="forecast-card">
          <div class="card-day">${item.day}</div>
          <span class="card-icon" aria-hidden="true">${getWeatherIcon(item.condition)}</span>
          <div class="card-condition">${item.condition}</div>
          <div class="card-temps">
            <span class="temp-high">H: ${formatTemp(item.highC)}</span>
            <span class="temp-low">L: ${formatTemp(item.lowC)}</span>
          </div>
        </article>
      `,
    )
    .join("");

  weeklyTableBody.innerHTML = data.weekly
    .map(
      (item) => `
        <tr>
          <td><strong>${item.day}</strong></td>
          <td>
            <span class="table-condition">
              <span aria-hidden="true">${getWeatherIcon(item.condition)}</span>
              <span>${item.condition}</span>
            </span>
          </td>
          <td>${item.rain}</td>
          <td>${formatTemp(item.lowC)}</td>
          <td><strong>${formatTemp(item.highC)}</strong></td>
        </tr>
      `,
    )
    .join("");
}

// 8. Event listeners
townSelect.addEventListener("change", (event) => {
  selectedTown = event.target.value;
  renderDashboard();
});

btnCelsius.addEventListener("click", () => {
  if (currentUnit === "C") return;

  currentUnit = "C";
  btnCelsius.classList.add("active");
  btnFahrenheit.classList.remove("active");
  renderDashboard();
});

btnFahrenheit.addEventListener("click", () => {
  if (currentUnit === "F") return;

  currentUnit = "F";
  btnFahrenheit.classList.add("active");
  btnCelsius.classList.remove("active");
  renderDashboard();
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("user-name").value.trim();
  const town = feedbackTownSelect.value;

  feedbackStatus.textContent = `Thank you, ${name}! Your weather report for ${town} has been recorded.`;
  feedbackForm.reset();
  feedbackTownSelect.value = selectedTown;

  setTimeout(() => {
    feedbackStatus.textContent = "";
  }, 5000);
});

// 9. Initialize the app
populateTownDropdowns();
renderDashboard();
