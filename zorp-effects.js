// Locate the decorative starfield container
const starfield = document.getElementById("zorp-starfield");

// Define the number of stars
const starCount = 120;

// Define the available star colors
const starColors = [
  "#fff6e5", // Warm ivory
  "#d2c4ea", // Soft lavender
  "#5de8d5", // Turquoise
  "#d4f542", // Electric lime
];

// Generate randomly positioned stars
function createStars() {
  if (!starfield) return;

  // Prevent duplicate stars
  starfield.replaceChildren();

  for (let i = 0; i < starCount; i++) {
    // Create an individual star
    const star = document.createElement("span");
    star.classList.add("zorp-star");

    // Randomize the star's position
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;

    // Randomize the star's size between 1 and 4 pixels
    const size = Math.random() * 3 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    // Randomly select a color
    const colorIndex = Math.floor(Math.random() * starColors.length);
    star.style.color = starColors[colorIndex];

    // Give each star an independent twinkling speed
    star.style.animationDuration = `${Math.random() * 4 + 3}s`;

    // Start each star at a different point in its animation
    star.style.animationDelay = `${Math.random() * -7}s`;

    // Add the star to the background
    starfield.appendChild(star);
  }
}

// Initialize the starfield
createStars();

// Create an individual shooting star
function createShootingStar() {
  if (!starfield) return;

  // Only activate shooting stars in Zorp mode
  if (document.documentElement.dataset.theme !== "zorp") return;

  // Respect reduced-motion preferences
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // Create the shooting star
  const shootingStar = document.createElement("span");
  shootingStar.classList.add("zorp-shooting-star");

  // Randomize the starting position
  shootingStar.style.left = `${Math.random() * 40 - 10}%`;
  shootingStar.style.top = `${Math.random() * 40}%`;

  // Add the shooting star to the background
  starfield.appendChild(shootingStar);

  // Remove the shooting star after its animation finishes
  shootingStar.addEventListener("animationend", () => {
    shootingStar.remove();
  });

  // Clean up if the animation is interrupted
  setTimeout(() => shootingStar.remove(), 2000);
}

// Schedule shooting stars at random intervals
function scheduleShootingStar() {
  const delay = Math.random() * 10000 + 8000;

  setTimeout(() => {
    createShootingStar();
    scheduleShootingStar();
  }, delay);
}

// Initialize the shooting star sequence
scheduleShootingStar();

// Create a UFO flyby
function createUFO() {
  const starfield = document.getElementById("zorp-starfield");

  if (!starfield) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const ufo = document.createElement("span");

  ufo.classList.add("zorp-ufo");
  ufo.textContent = "🛸";
  ufo.setAttribute("aria-hidden", "true");

  // Random flight altitude
  ufo.style.top = `${Math.random() * 40 + 10}%`;

  starfield.appendChild(ufo);

  // Remove UFO after its flight
  ufo.addEventListener("animationend", () => {
    ufo.remove();
  });

  // Backup cleanup
  setTimeout(() => {
    ufo.remove();
  }, 15000);
}

// Schedule random UFO flybys
function scheduleUFO() {
  const delay = Math.random() * 20000 + 20000;

  setTimeout(() => {
    if (
      document.getElementById("zorp-mode")
        ?.getAttribute("aria-pressed") === "true" &&
      !document.hidden &&
      !document.querySelector(".zorp-ufo")
    ) {
      createUFO();
    }

    scheduleUFO();
  }, delay);
}

// Start UFO scheduling
scheduleUFO();