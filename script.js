/* This starts the plant animation shortly after loading so the scene does not appear too abruptly. */
window.onload = function () {
    setTimeout(function () {
        document.body.classList.remove("not-loaded");
    }, 1000);
};

/* This fades the intro text out shortly after the user begins interacting so they have time to read the opening message first. */
const introText = document.getElementById("intro-text");

let introHidden = false;

document.addEventListener("mousemove", function () {

    if (!introHidden) {

        introHidden = true;

        setTimeout(function () {

            introText.classList.add("hidden");

        }, 2800);
    }
});


/* This tracks the glowing greenery effect to the cursor to create the feeling that nature is emerging around the user. */
const cursorGrowth = document.getElementById("cursor-growth");

document.addEventListener("mousemove", function (event) {

    cursorGrowth.style.left = event.clientX + "px";

    cursorGrowth.style.top = event.clientY + "px";
});