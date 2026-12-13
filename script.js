
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const themeBtn = document.getElementById("themeBtn");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("show"));
});

// Dark and light mode
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const light = document.body.classList.contains("light");
  themeBtn.textContent = light ? "🌙" : "☀️";

  try {
    localStorage.setItem("pixelstorm-theme", light ? "light" : "dark");
  } catch (error) {}
});

try {
  if (localStorage.getItem("pixelstorm-theme") === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
  }
} catch (error) {}

// Game search and category filters
const searchInput = document.getElementById("searchInput");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".game-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterGames() {
  const search = searchInput.value.toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = name.includes(search);
    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    const show = matchesSearch && matchesCategory;

    card.hidden = !show;
    if (show) visible++;
  });

  noResults.hidden = visible !== 0;
}

searchInput.addEventListener("input", filterGames);

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    selectedCategory = button.dataset.category;
    filterGames();
  });
});

// 10-second click challenge
const clickBtn = document.getElementById("clickBtn");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const gameMessage = document.getElementById("gameMessage");

let score = 0;
let timeLeft = 10;
let running = false;
let interval;

clickBtn.addEventListener("click", () => {
  if (!running) {
    startGame();
    return;
  }

  score++;
  scoreDisplay.textContent = "Score: " + score;
});

function startGame() {
  score = 0;
  timeLeft = 10;
  running = true;

  scoreDisplay.textContent = "Score: 0";
  timerDisplay.textContent = "10";
  gameMessage.textContent = "Go! Go! Go!";
  clickBtn.textContent = "CLICK FAST!";

  clearInterval(interval);

  interval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(interval);
  running = false;

  clickBtn.textContent = "PLAY AGAIN";
  timerDisplay.textContent = "0";
  gameMessage.textContent = "Time's up! Your score: " + score;
}

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

