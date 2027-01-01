let searchForm = document.querySelector("#search");

let searchInput = searchForm.querySelector("input");

searchForm.addEventListener("submit", (e) => {

    e.preventDefault();

    let query = searchInput.value.trim();

    if (query) {
        window.location.href =
            `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }

});