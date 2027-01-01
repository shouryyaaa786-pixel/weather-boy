let clock=document.querySelector("#clock");
let date=document.querySelector("#date");
let greeting=document.querySelector("#greeting");

function display(){
    let now=new Date();

    clock.textContent=now.toLocaleTimeString("en-IN",{
        hour:"2-digit",
        minutes:"2-digit"
    });

    date.textContent=now.toDateString();
    let hour=now.getHours();
    if(hour<12){
        greeting.textContent="Good Morning";

    }
    else if(hour<17){
        greeting.textContent="Good Afternoon";
    }
    else{
        greeting.textContent="Good Evening";
    }
}

display();
setInterval(display,1000);