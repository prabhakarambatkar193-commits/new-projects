
// Select all gallery images
const images = document.querySelectorAll(".gallery-item img");

// Check image loading status
images.forEach((img) => {

    img.addEventListener("load", () => {
        console.log("Image loaded successfully:", img.alt);
    });

    img.addEventListener("error", () => {
        console.error("Image failed to load:", img.src);
    });

});

// Display gallery information
console.log("Responsive Image Gallery Loaded Successfully!");
console.log("Total Gallery Images:", images.length);
