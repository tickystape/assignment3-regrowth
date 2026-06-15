/* This fades the intro text after the user begins interacting, giving them time to read the opening message first. */
const introText = document.getElementById("intro-text");
const revealCounter = document.getElementById("reveal-counter");

let introHidden = false;

document.addEventListener("mousemove", function () {
    if (!introHidden) {
        introHidden = true;

        setTimeout(function () {
            introText.classList.add("hidden");
            revealCounter.classList.add("visible");
        }, 1800);
    }
});


/* This moves the soft green glow with the cursor to suggest hidden growth beneath the digital surface. */
const cursorGrowth = document.getElementById("cursor-growth");

document.addEventListener("mousemove", function (event) {
    cursorGrowth.style.left = event.clientX + "px";
    cursorGrowth.style.top = event.clientY + "px";
});


/* This keeps each revealed hotspot visible and updates the counter when users discover new growth areas. */
const growthZones = document.querySelectorAll(".growth-zone");

let revealedCount = 0;

growthZones.forEach(function (zone) {
    let timer;

    zone.addEventListener("mouseenter", function () {
        clearTimeout(timer);
        zone.classList.add("active");

        if (!zone.classList.contains("revealed")) {
            zone.classList.add("revealed");
            revealedCount = revealedCount + 1;
            revealCounter.textContent = revealedCount + " / " + growthZones.length + " revealed";
        }
    });

    zone.addEventListener("mouseleave", function () {
        timer = setTimeout(function () {
            zone.classList.remove("active");
        }, 6500);
    });
});