/* This starts the plant animations shortly after loading so the page does not appear too abruptly. */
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


/* This moves the soft green cursor glow around the page to suggest hidden growth beneath the surface. */
const cursorGrowth = document.getElementById("cursor-growth");

document.addEventListener("mousemove", function (event) {
    cursorGrowth.style.left = event.clientX + "px";
    cursorGrowth.style.top = event.clientY + "px";
});


/* This creates small temporary grass sprouts behind the cursor so the interaction feels like regrowth is being left behind. */
const grassTrail = document.getElementById("grass-trail");

let lastSproutTime = 0;

document.addEventListener("mousemove", function (event) {
    let now = Date.now();

    if (now - lastSproutTime > 90) {
        lastSproutTime = now;

        let sprout = document.createElement("div");
        sprout.className = "trail-sprout";

        sprout.style.left = event.clientX + "px";
        sprout.style.top = event.clientY + "px";

        sprout.innerHTML = "<span></span><span></span><span></span>";

        grassTrail.appendChild(sprout);

        setTimeout(function () {
            sprout.remove();
        }, 2600);
    }
});


/* This keeps each hover zone active for a while after the cursor leaves, making the plant reveal feel more permanent and organic. */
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