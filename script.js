
/* =================================
   PIXELSTORM GAMING
   MAIN JAVASCRIPT
================================= */

// 1. MOBILE NAVIGATION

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


// 2. DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

let currentTheme = "dark";

try {
  currentTheme = localStorage.getItem("pixelstorm-theme") || "dark";
} catch (error) {
  console.log("Theme storage unavailable.");
}

function applyTheme() {
  document.body.classList.toggle("light", currentTheme === "light");
  themeBtn.textContent = currentTheme === "light" ? "🌙" : "☀️";
}

applyTheme();

themeBtn.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme();

  try {
    localStorage.setItem("pixelstorm-theme", currentTheme);
  } catch (error) {
    console.log("Could not save theme.");
  }
});


// 3. GAME SEARCH AND FILTERS

const searchInput = document.getElementById("gameSearch");
const gameCards = document.querySelectorAll(".game-card");
const filterButtons = document.querySelectorAll(".filter");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "all";

function filterGames() {
  const searchText = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  gameCards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = name.includes(searchText);
    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    const visible = matchesSearch && matchesCategory;

    card.hidden = !visible;

    if (visible) {
      visibleCount++;
    }
  });

  emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterGames);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    filterGames();
  });
});


// 4. CLICK CHALLENGE MINI GAME

const clickBtn = document.getElementById("clickBtn");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const bestDisplay = document.getElementById("best");
const gameMessage = document.getElementById("gameMessage");

let score = 0;
let timeLeft = 10;
let gameRunning = false;
let timer = null;

let bestScore = 0;

try {
  bestScore = Number(localStorage.getItem("pixelstorm-best") || 0);
} catch (error) {
  console.log("Best score storage unavailable.");
}

bestDisplay.textContent = bestScore;

function updateScore() {
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  bestDisplay.textContent = bestScore;
}

function startGame() {
  if (gameRunning) return;

  score = 0;
  timeLeft = 10;
  gameRunning = true;

  updateScore();

  clickBtn.textContent = "CLICK AS FAST AS YOU CAN!";
  clickBtn.disabled = false;

  gameMessage.textContent = "Go! Go! Go!";

  timer = setInterval(() => {
    timeLeft--;

    updateScore();

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timer);

  gameRunning = false;
  clickBtn.disabled = false;
  clickBtn.textContent = "PLAY AGAIN";

  if (score > bestScore) {
    bestScore = score;

    try {
      localStorage.setItem("pixelstorm-best", bestScore);
    } catch (error) {
      console.log("Could not save best score.");
    }

    gameMessage.textContent =
      "🏆 New personal best! You scored " + score + "!";
  } else {
    gameMessage.textContent =
      "Game over! Your score is " + score + ". Try again!";
  }

  updateScore();
}

clickBtn.addEventListener("click", () => {
  if (!gameRunning) {
    startGame();
    return;
  }

  score++;
  updateScore();
});


// 5. YOUTUBE CHANNEL LINK

const youtubeLink = document.getElementById("youtubeLink");

// Replace with your actual channel URL when ready.
const YOUTUBE_URL = "";

youtubeLink.addEventListener("click", event => {
  if (!YOUTUBE_URL) {
    event.preventDefault();
    alert("Our YouTube channel is coming soon!");
    return;
  }

  youtubeLink.href = YOUTUBE_URL;
  youtubeLink.target = "_blank";
  youtubeLink.rel = "noopener noreferrer";
});


// 6. CONTACT LINK

const contactLink = document.getElementById("contactLink");

// Add a suitable public contact page or supervised business email.
const CONTACT_URL = "";

contactLink.addEventListener("click", event => {
  if (!CONTACT_URL) {
    event.preventDefault();
    alert("Contact information coming soon!");
    return;
  }

  contactLink.href = CONTACT_URL;
  contactLink.target = "_blank";
  contactLink.rel = "noopener noreferrer";
});


// 7. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// 8. WEBSITE READY

console.log("🎮 PIXELSTORM GAMING IS READY!");
console.log("Welcome to the gaming world!");
