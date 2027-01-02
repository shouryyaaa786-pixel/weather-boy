let input=document.querySelector("#wallpaper-input");
let uploadBtn=document.querySelector("#btn-wallpaper");
let wallpaperGrid=document.querySelector("#wallpaperGrid");


let db;
let request=indexedDB.open("wallpaperDB",1);

request.onupgradeneeded=(e)=>{
    db=e.target.result;
    db.createObjectStore("wallpapers",{
        keyPath:"id",
        autoIncrement:true
    });
};

request.onsuccess=(e)=>{
    db=e.target.result;
    showWallpaper();
};


uploadBtn.addEventListener("click",()=>{
    let files=input.files;
    if(files.length===0){
        alert("no image selected");
        return;
    }

    let transaction=db.transaction("wallpapers","readwrite");
    let store=transaction.objectStore("wallpapers")

    for(let file of files){
        store.add({
            name:file.name,
            image:file
        });
    }


    transaction.oncomplete=()=>{
        input.value="";
        showWallpaper();
    };
})


function showWallpaper(){
    wallpaperGrid.innerHTML="";

    let transaction=db.transaction("wallpapers","readonly");
    let store=transaction.objectStore("wallpapers");

    let request=store.getAll();

    request.onsuccess=()=>{
        request.result.forEach((wallpaper) => {
            let imageURL=URL.createObjectURL(wallpaper.image);

            let img=document.createElement("img");
            img.src=imageURL;
            img.alt=wallpaper.name;

            wallpaperGrid.appendChild(img);

        });
    }

}

