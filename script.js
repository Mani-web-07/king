
// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// DARK / LIGHT THEME
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  themeBtn.textContent = document.body.classList.contains("light")
    ? "🌙 Theme"
    : "☀️ Theme";
});

// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// CLICK CHALLENGE
const clickBtn = document.getElementById("clickBtn");
const clickScoreDisplay = document.getElementById("clickScore");
const timeDisplay = document.getElementById("timeLeft");
const bestDisplay = document.getElementById("bestScore");
const clickMessage = document.getElementById("clickMessage");

let score = 0;
let timeLeft = 10;
let gameRunning = false;
let timer = null;

let bestScore = 0;

try {
  bestScore = Number(localStorage.getItem("spideeBestScore")) || 0;
} catch (error) {
  bestScore = 0;
}

bestDisplay.textContent = bestScore;

function endClickGame() {
  gameRunning = false;
  clearInterval(timer);

  clickBtn.textContent = "PLAY AGAIN";
  clickMessage.textContent = `Time's up! Your score: ${score}`;

  if (score > bestScore) {
    bestScore = score;
    bestDisplay.textContent = bestScore;

    try {
      localStorage.setItem("spideeBestScore", bestScore);
    } catch (error) {
      // The game still works if storage is unavailable.
    }

    clickMessage.textContent += " 🎉 New best score!";
  }
}

clickBtn.addEventListener("click", () => {
  if (!gameRunning) {
    score = 0;
    timeLeft = 10;
    gameRunning = true;

    clickScoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    clickBtn.textContent = "CLICK FAST!";
    clickMessage.textContent = "Go! Go! Go!";

    timer = setInterval(() => {
      timeLeft--;
      timeDisplay.textContent = timeLeft;

      if (timeLeft <= 0) {
        endClickGame();
      }
    }, 1000);

    return;
  }

  score++;
  clickScoreDisplay.textContent = score;
});

// NUMBER GUESS
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetGuessBtn = document.getElementById("resetGuessBtn");
const guessMessage = document.getElementById("guessMessage");
const attemptsDisplay = document.getElementById("attempts");

let secretNumber = Math.floor(Math.random() * 20) + 1;
let attempts = 0;
let guessFinished = false;

guessBtn.addEventListener("click", () => {
  if (guessFinished) {
    guessMessage.textContent = "Tap NEW NUMBER to play again.";
    return;
  }

  const guess = Number(guessInput.value);

  if (
    guessInput.value.trim() === "" ||
    !Number.isInteger(guess) ||
    guess < 1 ||
    guess > 20
  ) {
    guessMessage.textContent = "Please enter a whole number from 1 to 20.";
    return;
  }

  attempts++;
  attemptsDisplay.textContent = attempts;

  if (guess === secretNumber) {
    guessMessage.textContent = `🎉 Correct! You found it in ${attempts} attempts!`;
    guessFinished = true;
  } else if (guess < secretNumber) {
    guessMessage.textContent = "Too low! Try a bigger number.";
  } else {
    guessMessage.textContent = "Too high! Try a smaller number.";
  }

  guessInput.value = "";
  guessInput.focus();
});

guessInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    guessBtn.click();
  }
});

resetGuessBtn.addEventListener("click", () => {
  secretNumber = Math.floor(Math.random() * 20) + 1;
  attempts = 0;
  guessFinished = false;

  attemptsDisplay.textContent = "0";
  guessInput.value = "";
  guessMessage.textContent = "New number ready! Good luck.";
});

// ROCK PAPER SCISSORS
const choices = ["rock", "paper", "scissors"];
const rpsMessage = document.getElementById("rpsMessage");
const winsDisplay = document.getElementById("wins");
const lossesDisplay = document.getElementById("losses");

let wins = 0;
let losses = 0;

document.querySelectorAll(".choice-btn").forEach(button => {
  button.addEventListener("click", () => {
    const player = button.dataset.choice;
    const computer = choices[Math.floor(Math.random() * choices.length)];

    if (player === computer) {
      rpsMessage.textContent = `You chose ${player}; computer chose ${computer}. It's a draw!`;
    } else if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      wins++;
      winsDisplay.textContent = wins;
      rpsMessage.textContent = `You chose ${player}; computer chose ${computer}. You win! 🎉`;
    } else {
      losses++;
      lossesDisplay.textContent = losses;
      rpsMessage.textContent = `You chose ${player}; computer chose ${computer}. Computer wins this round!`;
    }
  });
});

