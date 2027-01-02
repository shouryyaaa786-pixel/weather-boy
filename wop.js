
let inp = document.querySelector(".input");
let city
let dauto = document.querySelector(".auto")
let lat, lon
let temperature = document.querySelector(".temp");
let ftemperaature = document.querySelector(".ftemp")
let humidity = document.querySelector(".humidity");
let precipitation = document.querySelector(".rain");
let wind = document.querySelector(".wind");
let UV = document.querySelector(".UV");
let code = document.querySelector(".code")

let accessKey = "";

function conditionCode(c) {
    if (c === 0) {
        return "clear"
    }
    else if (c == 1) {
        return "mainly clear"

    }
    else if (c == 2) {
        return "Partly Clear"

    }
    else if (c == 3) {
        return "overcast"

    }
    else if (c == 48 || c == 45) {
        return "foggy"

    }
    else if (c == 51 || c == 53 || c == 55) {
        return "drizzle"

    }
    else if (c == 61 || c == 63 || c == 65) {
        return "rain"

    }
    else if (c == 71 || 73 || 75) {
        return "snow"

    }
    else if (c == 80 || 81 || 82) {
        return "rain showers"

    }
    else if (c == 95) {
        return "thunderstorm"

    }
    else if (c == 96 || c == 99) {
        return "thunderstorm with hail"

    }

}

function query(weather) {

    let {
        temperature,
        humidity,
        wind,
        condition,
        is_day } = weather;




    let time = is_day ? "daytime" : "night";

    let scene = {
        clear: is_day ? "sunlit mountains blue sky" : "starry sky milky way night landscape",

        "mainly clear": is_day ? "sunny mountain landscape" : "clear starry night sky",

        "partly cloudy": "dramatic clouds over mountain landscape",

        overcast: "moody overcast cinematic landscape",

        foggy: "misty forest atmospheric photography",

        drizzle: "misty rainy forest cinematic photography",

        rain: is_day ? "lush green forest heavy rainfall" : "rainy city neon reflections night",

        "rain showers": "dramatic rainy landscape photography",

        snow: "snow covered mountains winter photography",

        thunderstorm: "dramatic lightning storm dark landscape",

        "thunderstorm with hail": "dramatic storm clouds landscape"
    };

    let temperatureStyle = temperature >= 30 ? "warm golden sunlight" : temperature <= 15 ? "cold winter atmosphere" : "soft natural lightning";

    let humidStyle = humidity >= 75 ? "lush humid misty atmosphere" : humidity <= 35 ? "dry clear atmosphere" : "";

    let windStyle = wind >= 30 ? "windswept trees dramatic clouds" : "";

    return `${scene[condition] || "beautiful natural landscape"}, ${time}, ${temperatureStyle}, ${humidStyle}, ${windStyle}`;

}


async function getwallpaper(searchquery) {
    let url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchquery)}&per_page=10&client_id=${accessKey}`
    let response = await fetch(url);
    let data = await response.json();

    if (!response.ok) {
        throw new Error(data.errors?.[0] || "unsplash API error");
    }

    if (!data.results || data.results.length === 0) {
        console.log("no wallpaper found");
        return;
    }

    let random = Math.floor(Math.random() * data.results.length);

    let image = data.results[random].urls.regular;

    document.body.style.backgroundImage = `url(${image})`;
    document.body.style.backgroundSize = "contain";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundColor = "#111";

    console.log("Wallpaper Query", searchquery);
}


async function info() {
    if (lat == null || lon == null) {
        console.log("Coordinates not available");
        return;
    }
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,uv_index,is_day&timezone=auto`;

    let response = await fetch(url);
    let data = await response.json();

    let current = data.current;




    console.log(data.current);

    temperature.hidden = false
    temperature.textContent = `TEMPERATURE: ${current.apparent_temperature} °C`;

    ftemperaature.hidden = false
    ftemperaature.textContent = ` FEELS LIKE : ${current.temperature_2m}`

    humidity.hidden = false;
    humidity.textContent = `HUMIDITY: ${current.relative_humidity_2m}`

    wind.hidden = false;
    wind.textContent = `WIND ${current.wind_speed_10m}`

    precipitation.hidden = false;
    precipitation.textContent = `PRECIPITATION ${current.precipitation}`

    UV.hidden = false;
    UV.textContent = `UV index:${current.uv_index}`

    let condition = conditionCode(current.weather_code);
    code.hidden = false


    let para = {
        clear: "Clear Sky ☀️",
        "partly cloudy": "Partly Cloudy ⛅",
        overcast: "Overcast ☁️",
        fog: "Foggy 🌫️",
        drizzle: "Drizzle 🌦️",
        rain: "Rain 🌧️",
        snow: "Snow ❄️",
        thunderstorm: "Thunderstorm ⛈️"
    }

    code.textContent = para[condition];

    let weather = {
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        condition: condition,
        is_day: current.is_day

    };

    let searchQuery = query(weather);




    let savedWallpapers = localStorage.getItem("selectedWallpapers");

    if (!savedWallpapers) {
        await getwallpaper(searchQuery);
    }


}


async function callapi() {
    if (!city.trim()) {
        console.log("Enter a city name");
        return;
    }

    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`

    let response = await fetch(url);
    let data = await response.json();

    if (!data.results || data.results.length === 0) {
        console.log("City not found");
        return;
    }
    lat = data.results[0].latitude;
    lon = data.results[0].longitude;


    console.log(lat, lon);
    await info();

}




dauto.addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            lat = position.coords.latitude;
            lon = position.coords.longitude;
            console.log(lat, lon);
            await info();
        }, (error) => {
            console.log("Location permission denied")
        }
    )




})







inp.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        city = inp.value;

        callapi();




    }

})
let savedWallpaper = localStorage.getItem("homepageWallpaper");

function wallpaper() {

      console.log("Wallpaper function started");

    // if (savedWallpaper) {
    //     document.body.style.backgroundImage = `url("${savedWallpaper}")`;
    //     document.body.style.backgroundSize = "cover";
    //     document.body.style.backgroundPosition = "center";
    //     return;
    // }
    let req = indexedDB.open("wallpaperDB", 1);

    req.onsuccess = (e) => {
        console.log("database open")
        let db = e.target.result;

        let transaction = db.transaction("wallpapers", "readonly");
        let store = transaction.objectStore("wallpapers");

        let getreq = store.getAll();
        getreq.onsuccess = () => {
            let wallpaper = getreq.result;
            if (wallpaper.length === 0) return;


            let lastWallpaperId=Number(localStorage.getItem("lastWallpaperId")
        
    )||null;

    let availableWallpaper=wallpaper.filter(img=>img.id!==lastWallpaperId);


    if(availableWallpaper.length===0){
        availableWallpaper=wallpaper;
    }

    let random=Math.floor(Math.random()*availableWallpaper.length);

    let selected=availableWallpaper[random];

    localStorage.setItem("lastWallpaperId",selected.id)


            let imageUrl = URL.createObjectURL(selected.image)

            document.body.style.backgroundImage = `url("${imageUrl}")`;
            document.body.style.backgroundSize = "contain";
            document.body.style.backgroundPosition = "center";
            // document.body.style.backgroundPosition = "center center";
            document.body.style.backgroundRepeat = "no-repeat";
            document.body.style.backgroundAttachment = "fixed";

            console.log(document.body.style.backgroundSize);
            console.log(document.body.style.backgroundPosition);
            console.log(document.body.style.backgroundRepeat);

        }
    }
}
wallpaper();

