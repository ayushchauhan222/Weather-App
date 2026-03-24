async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  try {
   
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoRes.json();

    if (!geoData.results) {
      alert("City not found");
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

   
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

   
    document.getElementById("cityName").innerText = `${name}, ${country}`;
    document.getElementById("temp").innerText = `Temperature: ${weatherData.current_weather.temperature}°C`;
    document.getElementById("desc").innerText = `Wind Speed: ${weatherData.current_weather.windspeed} km/h`;
    document.getElementById("humidity").innerText = `Weather Code: ${weatherData.current_weather.weathercode}`;
    document.getElementById("wind").innerText = `Time: ${weatherData.current_weather.time}`;

  } catch (error) {
    alert("Error fetching weather");
  }
}