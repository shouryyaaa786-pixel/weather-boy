let inp=document.querySelector(".input");
let city
let dauto=document.querySelector(".auto")
let lat,lon
let temperature=document.querySelector(".temp");
let ftemperaature=document.querySelector(".ftemp")
let humidity=document.querySelector(".humidity");
let rain=document.querySelector(".rain");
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

     

    console.log(data.current);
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