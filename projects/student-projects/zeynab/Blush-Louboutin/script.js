
// Shoe search
const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();
    let found = 0;

    products.forEach(function (product) {
        const shoeName = product.querySelector("h3").textContent.toLowerCase();

        if (shoeName.includes(searchValue)) {
            product.style.display = "block";
            found++;
        } else {
            product.style.display = "none";
        }
    });

    noResults.style.display = found === 0 ? "block" : "none";
});

// Designer story button
const storyButton = document.getElementById("storyButton");
const designerStory = document.getElementById("designerStory");

storyButton.addEventListener("click", function () {
    designerStory.classList.toggle("show");

    if (designerStory.classList.contains("show")) {
        storyButton.textContent = "HIDE HIS STORY";
    } else {
        storyButton.textContent = "DISCOVER HIS STORY";
    }
});

// Welcome message
console.log("Welcome to Blush Louboutin!");
