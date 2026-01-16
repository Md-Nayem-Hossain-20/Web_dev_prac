const trailContainer = document.querySelector(".trail-container");

// Neon colors for anime retro-future
const colors = ["#ff4da6", "#a855f7", "#00ffff", "#ff00ff", "#22d3ee"];

let mouseX = 0;
let mouseY = 0;
let lastX = 0;
let lastY = 0;

document.addEventListener("mousemove", e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Create spark function
function createSpark(x, y) {
  const dot = document.createElement("div");
  dot.classList.add("trail-dot");

  // Pick random neon color
  dot.style.color = colors[Math.floor(Math.random() * colors.length)];

  // Position
  dot.style.left = x + "px";
  dot.style.top = y + "px";

  trailContainer.appendChild(dot);

  // Remove after animation
  dot.addEventListener("animationend", () => dot.remove());
}

// Animate spark lag
function animate() {
  // Move fractionally towards mouse for lag effect
  lastX += (mouseX - lastX) * 0.3;
  lastY += (mouseY - lastY) * 0.3;

  // Create multiple sparks per frame
  for (let i = 0; i < 2; i++) {
    createSpark(lastX + (Math.random() - 0.5) * 20, lastY + (Math.random() - 0.5) * 20);
  }

  requestAnimationFrame(animate);
}

animate();
