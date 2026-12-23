let inputvalue = document.getElementById("value");
console.log(inputvalue);
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.key = "Enter";
    console.log("enter worked");

    fetchUser(inputvalue.value);
  }
});

async function fetchUser(evalue = " new delhi") {
  let response = await fetch(
    "https://api.weatherapi.com/v1/forecast.json?key=caa6a8ec707f4005b8d104319260212&q=" +
      evalue +
      "&days=3",
  );

  let data = await response.json();
  console.log(data);
  console.log(data.current.temp_c);
  document.getElementById("currenttemperature").textContent =
    data.current.temp_c;
  console.log(data.current.condition.icon);
  document.getElementById("tempicon").innerHTML =
    "<img src='" + data.current.condition.icon + "' height='150px'/>";
  document.getElementById("place").textContent = data.location.name;
  document.getElementById("place1").textContent = data.location.country;

  document.getElementById("time").textContent =
    data.location.localtime.split(" ");
  document.getElementById("feelslike").textContent = data.current.feelslike_c;
  document.getElementById("cloudstate").textContent =
    data.current.condition.text;
  document.getElementById("wind").textContent = data.current.wind_kph;
  document.getElementById("pressure").textContent = data.current.pressure_mb;
  document.getElementById("humidity").textContent = data.current.humidity;
  document.getElementById("visibility").textContent = data.current.vis_km;
  document.getElementById("dewpoint").textContent = data.current.dewpoint_c;
  document.getElementById("uv").textContent = data.current.uv;
  document.getElementById("1stdate").textContent =
    data.forecast.forecastday["0"].date;
  document.getElementById("1sticon").innerHTML =
    "<img src='" +
    data.forecast.forecastday["0"].day.condition.icon +
    "' height='120px'/>";
  document.getElementById("1sttemp").textContent =
    data.forecast.forecastday["0"].day.avgtemp_c;
  document.getElementById("2nddate").textContent =
    data.forecast.forecastday["1"].date;
  document.getElementById("2ndicon").innerHTML =
    "<img src='" +
    data.forecast.forecastday["1"].day.condition.icon +
    "' height='120px'/>";
  document.getElementById("2ndtemp").textContent =
    data.forecast.forecastday["1"].day.avgtemp_c;
  document.getElementById("3rddate").textContent =
    data.forecast.forecastday["2"].date;
  document.getElementById("3rdicon").innerHTML =
    "<img src='" +
    data.forecast.forecastday["2"].day.condition.icon +
    "' height='120px'/>";
  document.getElementById("3rdtemp").textContent =
    data.forecast.forecastday["2"].day.avgtemp_c;

  document.getElementById("6-hour").textContent =
    data.forecast.forecastday[0].hour[6].time;

  document.getElementById("6-icon").innerHTML =
    "<img src='" +
    data.forecast.forecastday[0].hour[6].condition.icon +
    "'height='100px'/>";
  document.getElementById("6-temp").textContent =
    data.forecast.forecastday[0].hour[6].temp_c;

  document.getElementById("6-status").textContent =
    data.forecast.forecastday[0].hour[6].condition.text;

  document.getElementById("9-hour").textContent =
    data.forecast.forecastday[0].hour[9].time;

  document.getElementById("9-icon").innerHTML =
    "<img src='" +
    data.forecast.forecastday[0].hour[9].condition.icon +
    "'height='100px'/>";
  document.getElementById("9-temp").textContent =
    data.forecast.forecastday[0].hour[9].temp_c;

  document.getElementById("9-status").textContent =
    data.forecast.forecastday[0].hour[9].condition.text;

  document.getElementById("12-hour").textContent =
    data.forecast.forecastday[0].hour[12].time;

  document.getElementById("12-icon").innerHTML =
    "<img src='" +
    data.forecast.forecastday[0].hour[12].condition.icon +
    "'height='100px'/>";
  document.getElementById("12-temp").textContent =
    data.forecast.forecastday[0].hour[12].temp_c;

  document.getElementById("12-status").textContent =
    data.forecast.forecastday[0].hour[12].condition.text;

  document.getElementById("15-hour").textContent =
    data.forecast.forecastday[0].hour[15].time;

  document.getElementById("15-icon").innerHTML =
    "<img src='" +
    data.forecast.forecastday[0].hour[15].condition.icon +
    "'height='100px'/>";
  document.getElementById("15-temp").textContent =
    data.forecast.forecastday[0].hour[15].temp_c;

  document.getElementById("15-status").textContent =
    data.forecast.forecastday[0].hour[15].condition.text;

  document.getElementById("18-hour").textContent =
    data.forecast.forecastday[0].hour[18].time;

  document.getElementById("18-icon").innerHTML =
    "<img src='" +
    data.forecast.forecastday[0].hour[18].condition.icon +
    "'height='100px'/>";
  document.getElementById("18-temp").textContent =
    data.forecast.forecastday[0].hour[18].temp_c;

  document.getElementById("18-status").textContent =
    data.forecast.forecastday[0].hour[18].condition.text;
}
fetchUser();
