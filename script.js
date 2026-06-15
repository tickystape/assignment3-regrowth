/* This starts the plant animations shortly after loading so the scene does not appear too abruptly. */
window.onload = function () {
    setTimeout(function () {
        document.body.classList.remove("not-loaded");
    }, 1000);
};


/* This fades the intro text after the user begins interacting, giving them time to read the opening message first. */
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


/* This moves the soft green glow with the cursor to suggest hidden growth beneath the digital surface. */
const cursorGrowth = document.getElementById("cursor-growth");

document.addEventListener("mousemove", function (event) {
    cursorGrowth.style.left = event.clientX + "px";
    cursorGrowth.style.top = event.clientY + "px";
});


/* This keeps each revealed hotspot visible for a few seconds after hover, making the regrowth feel lingering. */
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
        }, 6500);
    });
});