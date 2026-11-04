const getWeather = (city) => {
    let cityInput = document.getElementById("city");
    let cityNameValue = city || cityInput.value;
    if (!cityNameValue) {
        alert("Enter city name");
        return;
    }
    document.getElementById("cityName").innerText = cityNameValue;

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityNameValue}&count=1&language=en&format=json`)
        .then(res => res.json())
        .then(geoData => {
            if (!geoData.results) {
                alert("City not found!");
                return null;
            }
            let lat = geoData.results[0].latitude;
            let lon = geoData.results[0].longitude;
            return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,cloud_cover,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`);
        })
        .then(res => {
            if (!res) return null;
            return res.json();
        })
        .then(data => {
            if (!data) return;
            let cur = data.current;
            let daily = data.daily;
            document.getElementById("temp").innerHTML = cur.temperature_2m + " °C";
            document.getElementById("feels_like").innerHTML = cur.apparent_temperature + " °C";
            document.getElementById("humidity").innerHTML = cur.relative_humidity_2m;
            document.getElementById("min_temp").innerHTML = daily.temperature_2m_min[0] + " °C";
            document.getElementById("max_temp").innerHTML = daily.temperature_2m_max[0] + " °C";
            document.getElementById("wind_speed").innerHTML = cur.wind_speed_10m;
            document.getElementById("wind_degrees").innerHTML = cur.wind_direction_10m;
            document.getElementById("sunrise").innerHTML = new Date(daily.sunrise[0]).toLocaleTimeString();
            document.getElementById("sunset").innerHTML = new Date(daily.sunset[0]).toLocaleTimeString();
            document.getElementById("wind_speed2").innerHTML = cur.wind_speed_10m + " km/h";
            document.getElementById("temp2").innerHTML = cur.temperature_2m + " °C";
            document.getElementById("humidity2").innerHTML = cur.relative_humidity_2m + " %";
        })
        .catch(err => console.error(err));
}

document.getElementById("submit").addEventListener("click", (e) => {
    e.preventDefault();
    getWeather(document.getElementById("city").value);
});

getWeather("Delhi");

// 1 function se koi bhi city bhar sakta hai
async function fillCityRow(city, prefix) {
    try {
        let geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`).then(r => r.json());
        if (!geo.results) return;
        let lat = geo.results[0].latitude;
        let lon = geo.results[0].longitude;
        let data = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,cloud_cover,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`).then(r => r.json());
        let cur = data.current;
        let daily = data.daily;
        if (!document.getElementById(prefix + "cloud")) return;
        document.getElementById(prefix + "cloud").innerText = cur.cloud_cover + " %";
        document.getElementById(prefix + "feels").innerText = cur.apparent_temperature + " °C";
        document.getElementById(prefix + "humidity").innerText = cur.relative_humidity_2m + " %";
        document.getElementById(prefix + "max").innerText = daily.temperature_2m_max[0] + " °C";
        document.getElementById(prefix + "min").innerText = daily.temperature_2m_min[0] + " °C";
        document.getElementById(prefix + "sunrise").innerText = new Date(daily.sunrise[0]).toLocaleTimeString();
        document.getElementById(prefix + "sunset").innerText = new Date(daily.sunset[0]).toLocaleTimeString();
        document.getElementById(prefix + "temp").innerText = cur.temperature_2m + " °C";
        document.getElementById(prefix + "wind_deg").innerText = cur.wind_direction_10m;
        document.getElementById(prefix + "wind_speed").innerText = cur.wind_speed_10m + " km/h";
    } catch(e) { console.log(e); }
}

fillCityRow("Delhi", "d_");
fillCityRow("Pune", "p_");
fillCityRow("Bihar", "b_");
fillCityRow("Darbhanga", "D_");
fillCityRow("vaishali", "v_");
fillCityRow("noida", "n_");