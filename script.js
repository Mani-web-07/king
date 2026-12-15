
/* PIXELSTORM GAMING - FIXED JAVASCRIPT */

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});


// DARK / LIGHT MODE
const themeBtn = document.getElementById("themeBtn");

let theme = "dark";

try {
  theme = localStorage.getItem("pixelstorm-theme") || "dark";
} catch (error) {}

function setTheme() {
  document.body.classList.toggle("light", theme === "light");
  themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
}

setTheme();

themeBtn.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  setTheme();

  try {
    localStorage.setItem("pixelstorm-theme", theme);
  } catch (error) {}
});


// CLICK CHALLENGE GAME
const clickBtn = document.getElementById("clickBtn");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const bestDisplay = document.getElementById("best");
const gameMessage = document.getElementById("gameMessage");

let score = 0;
let timeLeft = 10;
let best = 0;
let running = false;
let timer = null;

try {
  best = Number(localStorage.getItem("pixelstorm-best") || 0);
} catch (error) {}

bestDisplay.textContent = best;

function updateDisplay() {
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  bestDisplay.textContent = best;
}

function startGame() {
  if (running) return;

  clearInterval(timer);

  score = 0;
  timeLeft = 10;
  running = true;

  updateDisplay();

  clickBtn.textContent = "CLICK NOW! ⚡";
  gameMessage.textContent = "Game started! Be fast!";

  timer = setInterval(() => {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      finishGame();
    }
  }, 1000);
}

function finishGame() {
  clearInterval(timer);

  running = false;

  clickBtn.textContent = "PLAY AGAIN";

  if (score > best) {
    best = score;

    try {
      localStorage.setItem("pixelstorm-best", best);
    } catch (error) {}

    gameMessage.textContent =
      "🏆 NEW BEST SCORE! You scored " + score + "!";
  } else {
    gameMessage.textContent =
      "Game over! Your score: " + score;
  }

  updateDisplay();
}

clickBtn.addEventListener("click", () => {
  if (!running) {
    startGame();
    return;
  }

  score++;
  updateDisplay();
});


// COPYRIGHT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();


// WEBSITE READY
console.log("PixelStorm Gaming loaded successfully!");
