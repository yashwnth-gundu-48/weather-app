document.getElementById("searchBtn").addEventListener('click', () => {
    let city = document.getElementById("cityInput").value.trim();
    console.log(city);
    if(city === "") {
        // console.log("Please enter a city name!");

        document.getElementById("errorMessage").textContent = "Please enter a city name!";

    } else {
        // document.getElementById("errorMessage").innerHTML = "Display city name in heading";
        document.getElementById("errorMessage").textContent = "";
        // document.getElementById("cityName").textContent = location.name;
        
        getWeather(city) 
        
        

    }    
})

async function getWeather(city) {
    let parms = new URLSearchParams ({
        name: city,
        count: 1,
        language: "en",
        format: "json"
    });
    let url = 'https://geocoding-api.open-meteo.com/v1/search?' + parms;
    let response = await fetch(url);
    let data = await response.json();
    if (!data.results || data.results.length === 0) {
        document.getElementById('errorMessage').textContent = "City not found!";
    } else {
        let location = data.results[0];
            // console.log(location.name);
            // console.log(location.country);
            // console.log(location.latitude);
            // console.log(location.longitude);

            let parms1 = new URLSearchParams({
                latitude: location.latitude,
                longitude: location.longitude,
                current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
                daily: 'weather_code,temperature_2m_max,temperature_2m_min',
                timezone: "auto",
                forecast_days: 5
            });
            let url1 = 'https://api.open-meteo.com/v1/forecast?' + parms1;
            let weather_response = await fetch(url1);
            let weather_data = await weather_response.json();
            console.log(weather_data);
            let current = weather_data.current;

            let obj = weather_data.daily;
            console.log(obj);
            let dates = obj.time;
            let maxTemp = obj.temperature_2m_max;
            let minTemp = obj.temperature_2m_min;
            let weatherCodes = obj.weather_code; 
            
            console.log(dates);
            document.getElementById("forecastContainer").innerHTML = "";
            
            for(let i = 0; i < 5; i++ ) {
                console.log(dates[i]);
                console.log(maxTemp[i]);
                console.log(minTemp[i]);
                console.log(weatherCodes[i]);
                let card = document.createElement('div');
                card.classList.add("forecast-card");

                let message = `<h3> Date ${dates[i]} </h3>
                                <p> Maximum temperature ${maxTemp[i]} </p>
                                <p> Minimum temperature ${minTemp[i]} </p>`

                                card.innerHTML = message;
                                forecastContainer.appendChild(card);
            }


            if (current.weather_code === 0) {
                document.getElementById('weatherDescription').innerHTML = "Weather Condition: " + "Clear sky";
            }
            else if (current.weather_code === 1) {
                document.getElementById('weatherDescription').innerHTML = "Weather Condition: " + "Mainly clear";
            }
            else if (current.weather_code === 2) {
                document.getElementById('weatherDescription').innerHTML = "Weather Condition: " + "Partly cloudy";
            }
            else {
                document.getElementById('weatherDescription').innerHTML = "Weather Condition: " + "Overcast";
            }

            // temperature = current.temperature_2m + "°C"
            // feelsLike = current.apparant_temperature + "°C"
            // humidity = current.relative_humidity_2m + "%"
            // windSpeed = current.wind_speed_10m + "km/h"

            console.log(current);
            document.getElementById("cityName").textContent = location.name;
            document.getElementById('temperature').textContent = current.temperature_2m + "°C";
            document.getElementById('feelsLike').textContent = "Feels like: " 
            + current.apparent_temperature + "°C";

            document.getElementById('humidity').textContent = "Humidity:" + current.relative_humidity_2m + "%";
            document.getElementById('windSpeed').textContent = "Wind Speed:" + current.wind_speed_10m + "km/h"
            if (current.weather_code === 0) {
                document.getElementById('weatherIcon').textContent = "☀️";
            }
            else if (current.weather_code === 1) {
                document.getElementById('weatherIcon').textContent = "🌤️";
            }
            else if (current.weather_code === 2) {
                document.getElementById('weatherIcon').textContent = "⛅";
            }
            else {
                document.getElementById('weatherIcon').textContent = "☁️";
            }
            
    }
    // console.log(data);
}   

// console.log();

