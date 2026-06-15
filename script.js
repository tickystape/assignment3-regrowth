/* This starts the plant animation shortly after loading so the scene does not appear too abruptly. */
window.onload = function () {
    setTimeout(function () {
        document.body.classList.remove("not-loaded");
    }, 1000);
};


/* This fades the intro text out shortly after the user begins interacting so they have time to read it first. */
const introText = document.getElementById("intro-text");

let introHidden = false;

document.addEventListener("mousemove", function () {
    if (!introHidden) {
        introHidden = true;

        setTimeout(function () {
            introText.classList.add("hidden");
        }, 1800);
    }
});


/* This moves the glowing greenery effect and grass with the cursor to suggest nature emerging around the user. */
const cursorGrowth = document.getElementById("cursor-growth");
const cursorGrass = document.getElementById("cursor-grass");

document.addEventListener("mousemove", function (event) {
    cursorGrowth.style.left = event.clientX + "px";
    cursorGrowth.style.top = event.clientY + "px";

    cursorGrass.style.left = event.clientX + "px";
    cursorGrass.style.top = event.clientY + "px";
});


/* This keeps each hover zone active for a while after the cursor leaves, making the reveal feel more like lingering regrowth. */
const growthZones = document.querySelectorAll(".growth-zone");

growthZones.forEach(function (zone) {
    let timer;

    zone.addEventListener("mouseenter", function () {
        clearTimeout(timer);
        zone.classList.add("active");
    });

    zone.addEventListener("mouseleave", function () {
        timer = setTimeout(function () {
            zone.classList.remove("active");
        }, 5000);
    });
});