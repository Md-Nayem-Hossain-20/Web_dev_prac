// =========================
// NAVBAR HIGHLIGHT ON SCROLL
// =========================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.dataset.section === current) {
      link.classList.add("active");
    }
  });
});

// =========================
// SCROLL TRAIL
// =========================
const trail = document.querySelector(".scroll-trail");
window.addEventListener("mousemove", e => {
  trail.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// =========================
// MULTIPLE NEON TRAIL SPARKS
// =========================
const trailContainer = document.querySelector(".trail-container");

document.addEventListener("mousemove", e => {
  const dot = document.createElement("div");
  dot.classList.add("trail-dot");
  trailContainer.appendChild(dot);

  // Position dot at cursor
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";

  // Remove dot after animation ends
  dot.addEventListener("animationend", () => {
    dot.remove();
  });
});
