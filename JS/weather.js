let apiKey = "79a70e480bdab3d60065ca5fdf1105c0",
    unit = "metric",
    currentCity = "cairo";

// Load default city on start
getWeather(currentCity);
getForecast(currentCity);

// When search button clicked
$(".searchBtn").on("click", function () {
    let city = $(".searchInput").val().trim();
    if (city !== "") {
        currentCity = city;
        getWeather(currentCity);
        getForecast(currentCity);
    }
});

// Allow pressing Enter to search
$(".searchInput").on("keypress", function (e) {
    if (e.key === "Enter") {
        $(".searchBtn").click();
    }
});
// Disable search button if input is empty
$(".searchInput").on("input", function () {
    let value = $(this).val().trim();
    if (value === "") {
        $(".searchBtn").prop("disabled", true);
    } else {
        $(".searchBtn").prop("disabled", false);
    }
});