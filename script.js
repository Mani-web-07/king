
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  menuBtn.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

// Dark and light theme
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("spidee-theme") === "light") {
  document.body.classList.add("light");
  themeBtn.textContent = "🌙";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const lightMode = document.body.classList.contains("light");
  themeBtn.textContent = lightMode ? "🌙" : "☀️";

  localStorage.setItem("spidee-theme", lightMode ? "light" : "dark");
});

// Game search and category filters
const searchInput = document.getElementById("searchInput");
const gameCards = document.querySelectorAll(".game-card");
const filterButtons = document.querySelectorAll(".filter");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterGames() {
  const searchText = searchInput.value.toLowerCase();
  let visibleCount = 0;

  gameCards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = name.includes(searchText);
    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    const visible = matchesSearch && matchesCategory;

    card.hidden = !visible;
    if (visible) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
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

// Click challenge
const startBtn = document.getElementById("startBtn");
const clickBtn = document.getElementById("clickBtn");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const bestDisplay = document.getElementById("best");
const gameMessage = document.getElementById("gameMessage");

let score = 0;
let timeLeft = 10;
let gameRunning = false;
let timer = null;

let best = Number(localStorage.getItem("spidee-best") || 0);
bestDisplay.textContent = best;

function startGame() {
  if (gameRunning) return;

  score = 0;
  timeLeft = 10;
  gameRunning = true;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  gameMessage.textContent = "Go! Click as fast as you can!";
  startBtn.disabled = true;
  clickBtn.disabled = false;

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timer);
  gameRunning = false;

  clickBtn.disabled = true;
  startBtn.disabled = false;

  if (score > best) {
    best = score;
    localStorage.setItem("spidee-best", best);
    bestDisplay.textContent = best;
    gameMessage.textContent = `New best score: ${score}! Amazing!`;
  } else {
    gameMessage.textContent = `Time's up! Your score: ${score}.`;
  }

  startBtn.textContent = "Play Again";
}

startBtn.addEventListener("click", startGame);

clickBtn.addEventListener("click", () => {
  if (!gameRunning) return;

  score++;
  scoreDisplay.textContent = score;
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
