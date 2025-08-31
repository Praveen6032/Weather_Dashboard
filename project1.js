const apiKey = "f860a527fb9832501e8f12862231f226";

document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const message = document.getElementById("message");
  const weatherCard = document.getElementById("weatherCard");

  if (!city) {
    message.textContent = "Please enter a city name.";
    weatherCard.classList.add("hidden");
    return;
  }

  message.textContent = "Loading...";
  weatherCard.classList.add("hidden");

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    document.getElementById("cityName").textContent = data.name;
    document.getElementById("temp").textContent = data.main.temp;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("wind").textContent = data.wind.speed;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    updateBackground(data.weather[0].description.toLowerCase());

    weatherCard.classList.remove("hidden");
    message.textContent = "";
  } catch (err) {
    if (err instanceof TypeError) {
      message.textContent = "❌ Network error. Please check your connection.";
    } else {
      message.textContent = "❌ " + err.message;
    }
  }
}

function updateBackground(condition) {
  const body = document.body;
  let imageUrl = "url('https://source.unsplash.com/1600x900/?weather')";

  if (condition.includes("clear")) {
    imageUrl = "url(../../Images/pexels-pixabay-314726.jpg)";
  } else if (condition.includes("cloud")) {
    imageUrl = "url(../../Images/pexels-pixabay-209831.jpg)";
  } else if (condition.includes("rain")) {
    imageUrl = "url(../../Images/pexels-miyatavictor-1824270.jpg)";
  } else if (condition.includes("snow")) {
    imageUrl = "url(../../Images/pexels-souvenirpixels-1571442.jpg)";
  } else if (condition.includes("thunder")) {
    imageUrl = "url(../../Images/pexels-philippedonn-1114688.jpg)";
  }

  body.style.backgroundImage = imageUrl;
}
