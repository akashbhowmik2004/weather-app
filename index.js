let city = document.querySelector(".city");
let inputCity = document.querySelector(".cityInput");
let temperature = document.querySelector(".temp");
let windSpeed = document.querySelector(".air p");
let humidityLevel = document.querySelector(".humidity p");
const body = document.body;

document.querySelector(".search").addEventListener("click", () => {
  weatherReport();
  inputCity.value = "";
});

inputCity.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    weatherReport();
    inputCity.value = "";
  }
});

// Weather background changer
const changeWeatherBackground = (weatherCondition, weatherId) => {
  // Remove existing weather classes and elements
  body.className = "";
  document.querySelectorAll(".rain, .sun, .cloud").forEach((el) => el.remove());

  const main = weatherCondition.toLowerCase();

  if (
    main.includes("rain") ||
    main.includes("drizzle") ||
    main.includes("thunderstorm")
  ) {
    body.classList.add("rainy");
    createRain();
    createClouds();
  } else if (main.includes("clear") || main.includes("sun")) {
    body.classList.add("sunny");
    createSun();
  } else if (
    main.includes("cloud") ||
    main.includes("mist") ||
    main.includes("fog")
  ) {
    body.classList.add("cloudy");
    createClouds();
  } else {
    // Default background
    body.classList.add("cloudy");
    createClouds();
  }
};

// Create rain animation
const createRain = () => {
  const rainContainer = document.createElement("div");
  rainContainer.className = "rain";

  for (let i = 0; i < 100; i++) {
    const raindrop = document.createElement("div");
    raindrop.className = "raindrop";
    raindrop.style.left = Math.random() * 100 + "%";
    raindrop.style.animationDuration = Math.random() * 0.5 + 0.5 + "s";
    raindrop.style.animationDelay = Math.random() * 2 + "s";
    rainContainer.appendChild(raindrop);
  }

  body.appendChild(rainContainer);
};

// Create sun animation
const createSun = () => {
  const sun = document.createElement("div");
  sun.className = "sun";
  body.appendChild(sun);
};

// Create clouds animation
const createClouds = () => {
  const cloud1 = document.createElement("div");
  cloud1.className = "cloud cloud1";

  const cloud2 = document.createElement("div");
  cloud2.className = "cloud cloud2";

  body.appendChild(cloud1);
  body.appendChild(cloud2);
};

var weatherReport = async () => {
  if (!inputCity.value.trim()) {
    city.innerHTML = "Please enter a city name";
    return;
  }

  var url = `https://api.openweathermap.org/data/2.5/weather?q=${inputCity.value}&appid=dfc733eb4b0da08eee8d7e5dbfc91e7f&units=metric`;

  try {
    var response = await fetch(url);
    var data = await response.json();

    if (data.cod === 200) {
      city.innerHTML = data.name + ", " + data.sys.country;
      temperature.innerHTML = data.main.temp.toFixed(1) + "°C";
      windSpeed.innerHTML = (data.wind.speed * 3.6).toFixed(1) + " km/hr";
      humidityLevel.innerHTML = data.main.humidity + "%";

      // Change background based on weather condition
      changeWeatherBackground(data.weather[0].main, data.weather[0].id);

      console.log(data);
    } else {
      city.innerHTML = "City not found ❌";
      temperature.innerHTML = "--°C";
      windSpeed.innerHTML = "-- km/hr";
      humidityLevel.innerHTML = "--%";
    }
  } catch (error) {
    console.error("Error fetching weather data:", error);
    city.innerHTML = "Error fetching data ⚠️";
    temperature.innerHTML = "--°C";
  }
};

// Initialize with default weather
window.addEventListener("load", () => {
  changeWeatherBackground("clear", 800);
});
