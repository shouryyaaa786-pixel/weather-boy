let input = document.querySelector("#wallpaper-input");
let uploadBtn = document.querySelector("#btn-wallpaper");
let wallpaperGrid = document.querySelector("#wallpaperGrid");
let selectedWallpaper = document.querySelector("#selectedWallpaper")

let selectedImg = [];
let homepageWallpaperId = Number(
    localStorage.getItem("homepageWallpaperId")
) || null;


let db;
let request = indexedDB.open("wallpaperDB", 1);

request.onupgradeneeded = (e) => {
    db = e.target.result;
    db.createObjectStore("wallpapers", {
        keyPath: "id",
        autoIncrement: true
    });
};

request.onsuccess = (e) => {
    db = e.target.result;
    showWallpaper();
};


uploadBtn.addEventListener("click", () => {
    let files = input.files;
    if (files.length === 0) {
        alert("no image selected");
        return;
    }

    let transaction = db.transaction("wallpapers", "readwrite");
    let store = transaction.objectStore("wallpapers")

    for (let file of files) {
        store.add({
            name: file.name,
            image: file
        });
    }


    transaction.oncomplete = () => {
        input.value = "";
        showWallpaper();
    };
})


function showWallpaper() {
    wallpaperGrid.innerHTML = "";

    let transaction = db.transaction("wallpapers", "readonly");
    let store = transaction.objectStore("wallpapers");

    let request = store.getAll();

    request.onsuccess = () => {
        request.result.forEach((wallpaper) => {
            let imageURL = URL.createObjectURL(wallpaper.image);

            let div = document.createElement("div");
            div.classList.add("wallpaper-item");

            let img = document.createElement("img");
            img.src = imageURL;
            img.alt = wallpaper.name;

            let selectBtn = document.createElement("button");
            if (wallpaper.id === homepageWallpaperId) {
                selectWallpaper(wallpaper);
            }
            selectBtn.textContent = "select";

            selectBtn.addEventListener("click", () => {
                selectWallpaper(wallpaper);
            });

            if (homepageWallpaperId && wallpaper.id === homepageWallpaperId) {
                selectWallpaper(wallpaper);
            }

            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () => {
                deleteWallpaper(wallpaper.id);
            })

            div.appendChild(img);
            div.appendChild(selectBtn);

            div.appendChild(deleteBtn);

            wallpaperGrid.appendChild(div);

        });
    }

}

function deleteWallpaper(id) {
    let transaction = db.transaction("wallpapers", "readwrite");
    let store = transaction.objectStore("wallpapers");

    store.delete(id);

    selectedImg=selectedImg.filter(item=>item.id!==id)

    if(homepageWallpaperId===id){
        localStorage.removeItem("homepageWallpaper");
        localStorage.removeItem("homepageWallpaperId");
        homepageWallpaperId=null;

    }

    transaction.oncomplete = () => {
        showWallpaper();
        showSelected();
    };
}

let selectBtn = document.createElement("button");
selectBtn.textContent = "select";

selectBtn.addEventListener("click", () => {
    selectedWallpaper(wallpaper);
});

// div.appendChild(img);
// div.appendChild(selectBtn);
// div.appendChild(deleteBtn);
// wallpaperGrid.appendChild(div);


function showSelected() {
    selectedWallpaper.innerHTML = "";

    if (selectedImg.length === 0) {
        selectedWallpaper.textContent = "No wallpaper Selected";
        return;
    }

    selectedImg.forEach((wallpaper) => {
        let div = document.createElement("div");
        div.classList.add("selected-item");

        let img = document.createElement("img");
        img.src = URL.createObjectURL(wallpaper.image);

        let removeBtn = document.createElement("button");
        let setBtn = document.createElement("button");
        setBtn.textContent = "Set as Homepage";

        setBtn.addEventListener("click", () => {
            homepageWallpaper(wallpaper);
        });
        removeBtn.textContent = "remove";

        removeBtn.addEventListener("click", () => {
            selectedImg = selectedImg.filter(
                (item) => item.id !== wallpaper.id
            )

            showSelected();
        });
        div.appendChild(img);
        div.appendChild(removeBtn);
        div.appendChild(setBtn);
        selectedWallpaper.appendChild(div);

    })
}


function selectWallpaper(wallpaper) {
    let alreadySelected = selectedImg.some(
        (item) => item.id === wallpaper.id
    )

    if (alreadySelected) {
        return;
    }

    selectedImg.push(wallpaper);
    showSelected();
}

function homepageWallpaper(wallpaper) {
    let reader = new FileReader();

    reader.onload = () => {
        localStorage.setItem("homepageWallpaper", reader.result);
        localStorage.setItem("homepageWallpaperId", wallpaper.id);

        homepageWallpaperId = wallpaper.id;

        alert("Homepage wallpaper updated!");
    };

    reader.readAsDataURL(wallpaper.image);
}

let removeHomepageBtn = document.querySelector("#remove-homepage");

removeHomepageBtn.addEventListener("click", () => {
    localStorage.removeItem("homepageWallpaper");
    localStorage.removeItem("homepageWallpaperId");

    homepageWallpaperId = null;

    alert("Homepage wallpaper removed!");
});