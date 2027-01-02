let input=document.querySelector("#wallpaper-input");
let uploadBtn=document.querySelector("#btn-wallpaper");
let wallpaperGrid=document.querySelector("#wallpaperGrid");
let selectedWallpaper=document.querySelector("#selectedWallpaper")

let selectedImg=[];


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

            let div=document.createElement("div");
            div.classList.add("wallpaper-item");

            let img=document.createElement("img");
            img.src=imageURL;
            img.alt=wallpaper.name;

            let deleteBtn=document.createElement("button");
            deleteBtn.textContent="Delete";

            deleteBtn.addEventListener("click",()=>{
                deleteWallpaper(wallpaper.id);
            })

            div.appendChild(img);
            div.appendChild(deleteBtn);

            wallpaperGrid.appendChild(div);

        });
    }

}

function deleteWallpaper(id){
    let transaction=db.transaction("wallpapers","readwrite");
    let store=transaction.objectStore("wallpapers");

    store.delete(id);

    transaction.oncomplete=()=>{
        showWallpaper();
    };
}

let selectBtn=document.createElement("button");
selectBtn.textContent="select";

selectBtn.addEventListener("click",()=>{
    selectedWallpaper(wallpaper);
});

div.appendChild(img);
div.appendChild(selectBtn);
div.appendChild(deleteBtn);
wallpaperGrid.appendChild(div);


function showSelected(){
    selectWallpaper.innerHTML="";

    if(selectedImg.length===0){
        selectWallpaper.textContent="No wallpaper Selected";
        return;
    }

    selectedImg.forEach((wallpaper)=>{
        
    })
}


function selectWallpaper(wallpaper){
    let alreadySelected=selectedImg.some(
        (item)=>item.id===wallpaper.id
    )

    if(alreadySelected){
        return;
    }

    selectedImg.push(wallpaper);
    showSelected();
}

