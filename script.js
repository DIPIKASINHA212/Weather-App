const apiKey = "4b79fea791642d8d16d24a403e5d2184";

const searchBtn = document.getElementById("searchBtn");

const cityInput =
document.getElementById("city");

const state =
document.getElementById("state");

const cityName =
document.getElementById("cityName");

const temperature =
document.getElementById("temperature");

const description =
document.getElementById("description");

const humidity =
document.getElementById("humidity");

const wind =
document.getElementById("wind");

const weatherIcon =
document.getElementById("weatherIcon");

const forecast =
document.getElementById("forecast");

const darkModeBtn =
document.getElementById("darkModeBtn");

const cities = {

    Gujarat:[
        "Ahmedabad",
        "Surat",
        "Rajkot",
        "Vadodara",
        "Ankleshwar"

    ],

    Maharashtra:[
        "Mumbai",
        "Pune",
        "Nagpur",
        "Nashik"
    ],

    Rajasthan:[
        "Jaipur",
        "Udaipur",
        "Jodhpur"
    ],

    Punjab:[
        "Amritsar",
        "Ludhiana",
        "Patiala"
    ],

    Karnataka:[
        "Bangalore",
        "Mysore",
        "Mangalore"
    ],

    "Tamil Nadu":[
        "Chennai",
        "Coimbatore",
        "Madurai"
    ],

    Kerala:[
        "Kochi",
        "Trivandrum",
        "Kozhikode"
    ],

    "Uttar Pradesh":[
        "Lucknow",
        "Kanpur",
        "Agra"
    ],

    "Madhya Pradesh":[
        "Bhopal",
        "Indore",
        "Gwalior",
        "Raipur"
        
    ],

    Bihar:[
        "Patna",
        "Gaya",
        "Bhagalpur"
    ],

    "West Bengal":[
        "Kolkata",
        "Darjeeling",
        "Siliguri"
    ],

    Delhi:[
        "New Delhi"
    ],

    "Jammu and Kashmir":[
        "Srinagar",
        "Jammu"
    ]

};

state.addEventListener("change", () => {

    const selectedState = state.value;

    cityInput.innerHTML =
    "<option>Select City</option>";

    cities[selectedState].forEach((city) => {

        cityInput.innerHTML +=
        `<option value="${city}">
            ${city}
        </option>`;

    });

});

searchBtn.addEventListener("click", () => {

    const city = cityInput.value;

    if(city === "Select City"){
        alert("Please select city");
        return;
    }

    getWeather(city);

    getForecast(city);

});

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

async function getWeather(city){

    const apiUrl =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response =
        await fetch(apiUrl);

        if(!response.ok){

            throw new Error(
            "City not found");

        }

        const data =
        await response.json();

        const weatherMain =
        data.weather[0].main;

        if(weatherMain === "Clouds"){

            document.body.style.background =
            "linear-gradient(135deg,#757f9a,#d7dde8)";

            description.innerText =
            "☁️ Cloudy";

        }

        else if(weatherMain === "Rain"){

            document.body.style.background =
            "linear-gradient(135deg,#4b79a1,#283e51)";

            description.innerText =
            "🌧️ Rainy";

        }

        else if(weatherMain === "Clear"){

            document.body.style.background =
            "linear-gradient(135deg,#f7971e,#ffd200)";

            description.innerText =
            "☀️ Clear Sky";

        }

        else{

            document.body.style.background =
            "linear-gradient(135deg,#4facfe,#00f2fe)";

        }

        cityName.innerText =
        data.name;

        temperature.innerText =
        `${Math.round(data.main.temp)}°C`;

        humidity.innerText =
        `Humidity: ${data.main.humidity}%`;

        wind.innerText =
        `Wind: ${data.wind.speed} km/h`;

        const iconCode =
        data.weather[0].icon;

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    }

    catch(error){

        alert(error.message);

    }

}

async function getForecast(city){

    const forecastUrl =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const response =
    await fetch(forecastUrl);

    const data =
    await response.json();

    forecast.innerHTML = "";

    for(let i = 0;
        i < data.list.length;
        i += 8){

        const item =
        data.list[i];

        const date =
        new Date(item.dt_txt)
        .toDateString();

        const temp =
        Math.round(item.main.temp);

        const icon =
        item.weather[0].icon;

        forecast.innerHTML += `
        
        <div class="forecast-card">

            <h4>${date}</h4>

            <img src=
            "https://openweathermap.org/img/wn/${icon}@2x.png">

            <p>${temp}°C</p>

        </div>
        
        `;
    }
}