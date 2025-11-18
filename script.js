let apiKey = '331ca92302e15a439c9d10c2f72bc394';

let city = document.getElementById('city');
let resultDiv = document.getElementById('weather-result');

document.getElementById('weather-form').addEventListener('submit', function(event){
    event.preventDefault();
    let cityName = city.value.trim();
    if(cityName) {
        getWeather(cityName);
    }
});

async function getWeather(cityName){
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
    try {
        let response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok: ' + response.statusText);
        }
        let data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        resultDiv.innerHTML = `<p>Could not fetch weather data. Please try again.</p>`;
    }
}

function displayWeather(data){
    resultDiv.innerHTML = `
        <h2>Weather in ${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Condition: ${data.weather[0].description}</p>
    `;
}
