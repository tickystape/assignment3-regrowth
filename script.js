/* This fades out the intro text once the user begins interacting, shifting focus onto the interaction itself. */
const introText = document.getElementById("intro-text");

document.body.onmousemove = function () {
    introText.classList.add("hidden");
};


/* This tracks the glowing greenery effect to the cursor to create the feeling that nature is emerging around the user. */
const cursorGrowth = document.getElementById("cursor-growth");

document.addEventListener("mousemove", function (event) {

    cursorGrowth.style.left = event.clientX + "px";

    cursorGrowth.style.top = event.clientY + "px";
});