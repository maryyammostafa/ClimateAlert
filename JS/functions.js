// Update theme icon depending on current mode dark/light
function updateIcon() {
    if ($("html").hasClass("dark")) {
        $(".toggler i").removeClass("fa-moon").addClass("fa-sun");
    }
    else {
        $(".toggler i").removeClass("fa-sun").addClass("fa-moon");
    }
}

// Fetch current weather data for selected city
function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`)
    .then(response => response.json())
    .then(data => {
        if (data.cod != 200) throw new Error("City not found");
        $(".cityName").text(`${data.name}, ${data.sys.country}`);
        $(".mainTemp").html(`${Math.round(data.main.temp)}°${unit === "metric" ? "C" : "F"}<span class="toggle fs-4" onclick="toggleUnit(this)">°${unit === "metric" ? "F" : "C"}</span>`);
        $(".feels").text(`Feels like ${Math.round(data.main.feels_like)}°`);
        $(".desc").text(data.weather[0].description);
        $(".weatherIcon").attr("src", `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`);
        $(".humidity").text(`${data.main.humidity}%`);
        $(".wind").text(`${data.wind.speed} km/h `);
        $(".clouds").text(`${data.clouds.all}%`);
    })
    .catch(() => {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'City not found! Please try again'
        });
    });
}

// Fetch 5-day forecast data
function getForecast(city){
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${apiKey}`)
    .then(response => response.json())
    .then(data => {
        if (data.cod != 200) return;
        let hours = data.list.slice(0,6),
            days = {},
            box = "";
        hours.forEach(item => {
            box +=`
                <div class="col-2">
                    <div class="item">
                        <h5 class="time m-0">${item.dt_txt.split(" ")[1].slice(0,5)}</h5>
                        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" class="img-fluid" alt="">
                        <h5 class="temp">${Math.round(item.main.temp)}°</h5>
                    </div>
                </div>
            `
        });
        $(".row.times").html(box);
        data.list.forEach(item => {
            let date = item.dt_txt.split(" ")[0];
            if(!days[date]){
                days[date] = {
                    temps: [],
                    icon: item.weather[0].icon
                }
            }
            days[date].temps.push(item.main.temp);
        });
        renderDays(days);
    })
    .catch(error => console.log(error));
}

// Render next 5 days forecast
function renderDays(days){
    let box = "",
        count = 0;
    for (let date in days){
        if (count == 5) break;
        let temps = days[date].temps,
            dayName = new Date(date).toLocaleDateString("en-US", {weekday: "short"});
        box += `
            <div class="forecast">
                <p>${dayName}</p>
                <img src="https://openweathermap.org/img/wn/${days[date].icon}.png" class="img-fluid" alt="">
                <p>${Math.round(Math.min(...temps))}° / ${Math.round(Math.max(...temps))}°</p>
            </div>
            <hr>
        `
        count++;
    }
    $(".days").html(box);
}

// Switch between Celsius and Fahrenheit
function toggleUnit(that){
    unit = (unit === "metric") ? "imperial" : "metric";
    getWeather(currentCity);
    getForecast(currentCity);
}