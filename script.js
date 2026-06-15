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
        }, 3800);
    }
});


/* This moves the soft green glow with the cursor to suggest hidden growth beneath the digital surface. */
const cursorGrowth = document.getElementById("cursor-growth");

document.addEventListener("mousemove", function (event) {
    cursorGrowth.style.left = event.clientX + "px";
    cursorGrowth.style.top = event.clientY + "px";
});


/* This keeps discovered hotspots permanently visible and updates the counter when new growth is found. */
const growthZones = document.querySelectorAll(".growth-zone");

let revealedCount = 0;

growthZones.forEach(function (zone) {
    zone.addEventListener("mouseenter", function () {
        zone.classList.add("active");

        if (!zone.classList.contains("revealed")) {
    zone.classList.add("revealed");
    revealedCount = revealedCount + 1;
    revealCounter.textContent = revealedCount + " / " + growthZones.length + " revealed";

    if (revealedCount >= 3) {
        document.body.classList.add("more-growth");
    }
    }
    });
});