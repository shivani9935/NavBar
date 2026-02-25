let lastScroll = 0;
const nav = document.querySelector("nav");

window.addEventListener("scroll", function() {

    let currentScroll = window.pageYOffset;

    // Always show navbar at top
    if (currentScroll <= 0) {
        nav.style.transform = "translateY(0)";
        return;
    }

    if (currentScroll > lastScroll) {
        // Scroll Down
        nav.style.transform = "translateY(-100%)";
    } else {
        // Scroll Up
        nav.style.transform = "translateY(0)";
    }

    lastScroll = currentScroll;
});
