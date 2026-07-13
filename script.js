
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const navication = document.querySelector(".navication");
const menuBtn = document.querySelector(".menu-btn");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("data-page");

    // update active nav link
    navLinks.forEach((l) => l.classList.remove("active-link"));
    link.classList.add("active-link");

    // hide all pages
    pages.forEach((page) => {
      page.classList.remove("active");
      page.classList.remove("blink");
    });

    // show target page + trigger blink animation
    const targetPage = document.getElementById(target);
    if (targetPage) {
      targetPage.classList.add("active");

      // force reflow so the animation restarts every click
      void targetPage.offsetWidth;
      targetPage.classList.add("blink");

      targetPage.addEventListener(
        "animationend",
        () => targetPage.classList.remove("blink"),
        { once: true }
      );
    }

    // close mobile menu after selecting a link
    if (navication.classList.contains("show")) {
      navication.classList.remove("show");
    }
  });
});

// ============================
// Mobile hamburger menu toggle
// ============================
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navication.classList.toggle("show");
  });
}