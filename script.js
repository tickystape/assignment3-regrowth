/* This fades out the intro text after the user begins moving through the experience. */
const introText = document.getElementById("intro-text");

let introHidden = false;

document.addEventListener("mousemove", function () {

    if (!introHidden) {

        introText.classList.add("hidden");

        introHidden = true;
    }
});


/* This tracks the glowing greenery effect to the cursor to create the feeling that nature is emerging around the user. */
const cursorGrowth = document.getElementById("cursor-growth");

document.addEventListener("mousemove", function (event) {

    cursorGrowth.style.left = event.clientX + "px";

    cursorGrowth.style.top = event.clientY + "px";
});