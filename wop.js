let inp=document.querySelector(".input");
let city
let dauto=document.querySelector(".auto")
let lat,lon
let temperature=document.querySelector(".temp");
let ftemperaature=document.querySelector(".ftemp")
let humidity=document.querySelector(".humidity");
let precipitation=document.querySelector(".rain");
let wind=document.querySelector(".wind");
let UV=document.querySelector(".UV");
let code=document.querySelector(".code")


async function info(){
     if (lat == null || lon == null) {
        console.log("Coordinates not available");
        return;
    }
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,uv_index&timezone=auto`;

    let response=await fetch(url);
    let data=await response.json();

//     interval
// : 
// 900
// precipitation
// : 
// 0
// relative_humidity_2m
// : 
// 83
// temperature_2m
// : 
// 11.7
// time
// : 
// "2026-12-31T21:45"
// uv_index
// : 
// 0
// weather_code
// : 
// 0
// wind_speed_10m
// : 
// 6.5

     

    console.log(data.current);
    temperature.hidden=false
    
     temperature.textContent = `TEMPERATURE: ${data.current.apparent_temperature} °C`;

     ftemperaature.hidden=false
     ftemperaature.textContent=` FEELS LIKE : ${data.current.temperature_2m}`

     humidity.hidden=false;
     humidity.textContent=`HUMIDITY: ${data.current.relative_humidity_2m}`
     wind.hidden=false;
     wind.textContent=`WIND ${data.current.wind_speed_10m}`
     precipitation.hidden=false;
     precipitation.textContent=`PRECIPITATION ${data.current.precipitation}`
     
     let c=data.current.weather_code;
     code.hidden=false
     if(c===0){
        code.textContent=`Clear Sky ☀️`
     }
     else if(c==1){
        code.textContent=`Mainly Clear`

     }
     else if(c==2){
        code.textContent=`Partly Clear`

     }
     else if(c==3){
        code.textContent=`Overcast`

     }
     else if(c==48||c==45){
        code.textContent=`Foggy`

     }
     else if(c==51||c==53||c==55){
        code.textContent=`Drizzle`

     }
     else if(c==61||c==63||c==65){
        code.textContent=`Rain`

     }
     else if(c==71||73||75){
        code.textContent=`Snow`

     }
     else if(c==80||81||82){
        code.textContent=`Rain showers`

     }
     else if(c==95){
        code.textContent=`Thunderstorm`

     }
     else if(c==96||c==99){
        code.textContent=`Thunderstorm witl hail`

     }


}


async function callapi(){
    let url=`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`

    let response = await fetch (url);
    let data= await response.json();

    if (!data.results || data.results.length === 0) {
        console.log("City not found");
        return;
    }
    lat=data.results[0].latitude;
    lon=data.results[0].longitude;


   console.log(lat,lon);
   info();

}




dauto.addEventListener("click",()=>{
navigator.geolocation.getCurrentPosition(
    (position)=>{
         lat=position.coords.latitude;
         lon=position.coords.longitude;
        console.log(lat,lon);
        info();
    },(error)=>{
        console.log("Location permission denied")
    }
)




})







inp.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        city=inp.value;

    callapi(); 
    
    

    
}

})