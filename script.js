
const modal = document.getElementById("gameModal");
const gameArea = document.getElementById("gameArea");
const gameTitle = document.getElementById("gameTitle");

let timers = [];
let gameCleanups = [];

function later(fn, ms) {
  const id = setTimeout(fn, ms);
  timers.push(id);
  return id;
}

function every(fn, ms) {
  const id = setInterval(fn, ms);
  timers.push(id);
  return id;
}

function cleanupGame() {
  timers.forEach(id => {
    clearTimeout(id);
    clearInterval(id);
  });
  timers = [];
  gameCleanups.forEach(fn => fn());
  gameCleanups = [];
}

function showGame(title, html) {
  cleanupGame();
  gameTitle.textContent = title;
  gameArea.innerHTML = html;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function message(text) {
  const el = document.getElementById("gameMessage");
  if (el) el.textContent = text;
}

function actionButton(text, fn) {
  const button = document.createElement("button");
  button.className = "game-action";
  button.textContent = text;
  button.addEventListener("click", fn);
  return button;
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

// 1. CLICK CHALLENGE
function clickGame() {
  showGame("Click Challenge", `
    <p>Click the button as many times as possible in 10 seconds.</p>
    <div class="big-number" id="clickScore">0</div>
    <p id="gameMessage" class="game-message">Press Start to begin!</p>
    <div id="clickControls"></div>
    <p>Personal best: <strong id="bestScore">0</strong></p>
  `);

  const bestKey = "spidee-den-click-best";
  let score = 0;
  let active = false;
  let endTime = 0;

  document.getElementById("bestScore").textContent =
    localStorage.getItem(bestKey) || 0;

  const controls = document.getElementById("clickControls");

  function start() {
    score = 0;
    active = true;
    endTime = Date.now() + 10000;
    document.getElementById("clickScore").textContent = score;
    message("Go! Click quickly!");
    controls.innerHTML = "";

    const click = actionButton("CLICK ME!", () => {
      if (!active) return;
      score++;
      document.getElementById("clickScore").textContent = score;
    });
    controls.appendChild(click);

    every(() => {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      message(`Time left: ${remaining} seconds`);

      if (remaining <= 0) {
        active = false;
        cleanupGameTimersOnly();
        const oldBest = Number(localStorage.getItem(bestKey) || 0);
        if (score > oldBest) localStorage.setItem(bestKey, score);
        document.getElementById("bestScore").textContent =
          localStorage.getItem(bestKey);
        message(`Time's up! Your score: ${score}`);
        controls.innerHTML = "";
        controls.appendChild(actionButton("PLAY AGAIN", start));
      }
    }, 100);
  }

  function cleanupGameTimersOnly() {
    timers.forEach(id => {
      clearTimeout(id);
      clearInterval(id);
    });
    timers = [];
  }

  controls.appendChild(actionButton("START GAME", start));
}

// 2. REACTION TEST
function reactionGame() {
  showGame("Reaction Test", `
    <p>Wait for the green button, then tap it as quickly as possible.</p>
    <p id="gameMessage" class="game-message">Press Start when ready.</p>
    <div id="reactionControls"></div>
  `);

  const controls = document.getElementById("reactionControls");
  let ready = false;
  let startedAt = 0;
  let waiting = false;

  function start() {
    cleanupGame();
    ready = false;
    waiting = true;
    controls.innerHTML = "";
    message("Wait for green...");
    const btn = actionButton("WAIT...", clicked);
    btn.style.background = "#777";
    controls.appendChild(btn);

    later(() => {
      if (!waiting) return;
      ready = true;
      startedAt = performance.now();
      btn.textContent = "TAP NOW!";
      btn.style.background = "#16a34a";
      message("NOW!");
    }, 1500 + Math.random() * 3000);
  }

  function clicked() {
    if (!waiting) return;
    if (!ready) {
      waiting = false;
      message("Too early! Try again.");
      controls.innerHTML = "";
      controls.appendChild(actionButton("TRY AGAIN", start));
      return;
    }
    waiting = false;
    const result = Math.round(performance.now() - startedAt);
    message(`Your reaction time: ${result} ms`);
    controls.innerHTML = "";
    controls.appendChild(actionButton("PLAY AGAIN", start));
  }

  controls.appendChild(actionButton("START", start));
}

// 3. NUMBER GUESS
function guessGame() {
  showGame("Number Guess", `
    <p>I'm thinking of a number between 1 and 100.</p>
    <input class="game-input" id="guessInput" type="number" min="1" max="100" placeholder="Enter a number">
    <button class="game-action" id="guessSubmit">GUESS</button>
    <p id="gameMessage" class="game-message">You have 7 attempts.</p>
    <p id="guessAttempts"></p>
    <button class="game-action" id="guessRestart">NEW GAME</button>
  `);

  let answer = Math.floor(Math.random() * 100) + 1;
  let attempts = 7;
  const input = document.getElementById("guessInput");

  function reset() {
    answer = Math.floor(Math.random() * 100) + 1;
    attempts = 7;
    input.value = "";
    input.disabled = false;
    document.getElementById("guessSubmit").disabled = false;
    message("New number! You have 7 attempts.");
    document.getElementById("guessAttempts").textContent = "";
  }

  document.getElementById("guessSubmit").onclick = () => {
    const value = Number(input.value);
    if (!input.value || value < 1 || value > 100) {
      message("Enter a number from 1 to 100.");
      return;
    }

    attempts--;
    if (value === answer) {
      message("Correct! You won! 🎉");
      input.disabled = true;
      document.getElementById("guessSubmit").disabled = true;
    } else if (attempts === 0) {
      message(`Game over! The number was ${answer}.`);
      input.disabled = true;
      document.getElementById("guessSubmit").disabled = true;
    } else {
      message(value < answer ? "Too low! Try higher." : "Too high! Try lower.");
    }
    document.getElementById("guessAttempts").textContent =
      `Attempts left: ${attempts}`;
  };

  document.getElementById("guessRestart").onclick = reset;
}

// 4. ROCK PAPER SCISSORS
function rpsGame() {
  showGame("Rock Paper Scissors", `
    <p>Choose your move!</p>
    <div class="choice-grid" id="rpsChoices"></div>
    <p id="gameMessage" class="game-message">Let's play!</p>
    <p id="rpsScore">You: 0 | Computer: 0</p>
  `);

  let userScore = 0;
  let computerScore = 0;
  const choices = ["Rock ✊", "Paper ✋", "Scissors ✌️"];
  const area = document.getElementById("rpsChoices");

  choices.forEach(choice => {
    area.appendChild(actionButton(choice, () => {
      const computer = randomItem(choices);
      let result;

      if (choice === computer) result = "It's a draw!";
      else if (
        (choice.startsWith("Rock") && computer.startsWith("Scissors")) ||
        (choice.startsWith("Paper") && computer.startsWith("Rock")) ||
        (choice.startsWith("Scissors") && computer.startsWith("Paper"))
      ) {
        userScore++;
        result = "You win this round! 🎉";
      } else {
        computerScore++;
        result = "Computer wins this round!";
      }

      message(`${choice} vs ${computer}. ${result}`);
      document.getElementById("rpsScore").textContent =
        `You: ${userScore} | Computer: ${computerScore}`;
    }));
  });
}

// 5. MEMORY MATCH
function memoryGame() {
  const emojis = ["🐱", "🚀", "🍕", "⚽", "🌟", "🐼", "🎧", "🍎"];
  const cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

  showGame("Memory Match", `
    <p>Find all 8 matching pairs.</p>
    <p id="gameMessage" class="game-message">Matches: 0 / 8</p>
    <div class="memory-grid" id="memoryGrid"></div>
  `);

  const grid = document.getElementById("memoryGrid");
  let first = null;
  let lock = false;
  let matches = 0;

  cards.forEach((emoji, index) => {
    const btn = document.createElement("button");
    btn.className = "memory-card";
    btn.textContent = "?";
    btn.dataset.emoji = emoji;
    btn.addEventListener("click", () => {
      if (lock || btn.disabled || btn === first) return;
      btn.textContent = emoji;

      if (!first) {
        first = btn;
        return;
      }

      if (first.dataset.emoji === emoji) {
        first.disabled = true;
        btn.disabled = true;
        first = null;
        matches++;
        message(`Matches: ${matches} / 8`);
        if (matches === 8) message("You matched every pair! 🏆");
      } else {
        lock = true;
        const previous = first;
        first = null;
        later(() => {
          previous.textContent = "?";
          btn.textContent = "?";
          lock = false;
        }, 700);
      }
    });
    grid.appendChild(btn);
  });
}

// 6. MATH SPRINT
function mathGame() {
  showGame("Math Sprint", `
    <p>Solve 5 questions correctly.</p>
    <div class="big-number" id="mathQuestion"></div>
    <input class="game-input" id="mathInput" type="number" placeholder="Your answer">
    <button class="game-action" id="mathSubmit">SUBMIT</button>
    <p id="gameMessage" class="game-message">Question 1 of 5</p>
    <button class="game-action" id="mathRestart">RESTART</button>
  `);

  let question = 0;
  let answer = 0;
  let points = 0;

  function next() {
    question++;
    if (question > 5) {
      document.getElementById("mathQuestion").textContent = `${points} / 5`;
      message("Finished! Great effort!");
      document.getElementById("mathSubmit").disabled = true;
      return;
    }

    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    const op = randomItem(["+", "-", "×"]);

    if (op === "+") answer = a + b;
    if (op === "-") answer = a - b;
    if (op === "×") answer = a * b;

    document.getElementById("mathQuestion").textContent = `${a} ${op} ${b} = ?`;
    document.getElementById("mathInput").value = "";
    message(`Question ${question} of 5 | Score: ${points}`);
  }

  document.getElementById("mathSubmit").onclick = () => {
    const input = document.getElementById("mathInput");
    if (input.value === "") {
      message("Enter your answer first.");
      return;
    }
    if (Number(input.value) === answer) points++;
    next();
  };

  document.getElementById("mathRestart").onclick = () => {
    question = 0;
    points = 0;
    document.getElementById("mathSubmit").disabled = false;
    next();
  };

  next();
}

// 7. COLOR MATCH
function colorGame() {
  const colors = [
    { name: "RED", code: "#ef4444" },
    { name: "BLUE", code: "#3b82f6" },
    { name: "GREEN", code: "#22c55e" },
    { name: "YELLOW", code: "#eab308" },
    { name: "PURPLE", code: "#a855f7" }
  ];

  showGame("Color Match", `
    <p>Choose the color shown in the word.</p>
    <div class="big-number" id="colorWord"></div>
    <div class="choice-grid" id="colorChoices"></div>
    <p id="gameMessage" class="game-message">Score: 0</p>
  `);

  let score = 0;
  let round = 0;
  let correct = null;

  function next() {
    round++;
    if (round > 10) {
      message(`Finished! Your score: ${score} / 10`);
      document.getElementById("colorChoices").innerHTML = "";
      return;
    }

    correct = randomItem(colors);
    const word = document.getElementById("colorWord");
    word.textContent = correct.name;
    word.style.color = correct.code;

    const options = [...colors].sort(() => Math.random() - 0.5);
    const choices = document.getElementById("colorChoices");
    choices.innerHTML = "";

    options.forEach(color => {
      const btn = actionButton(color.name, () => {
        if (color.name === correct.name) score++;
        message(`Score: ${score} / 10`);
        next();
      });
      btn.style.background = color.code;
      choices.appendChild(btn);
    });
  }

  next();
}

// 8. TYPING RACE
function typingGame() {
  const sentence = "Gaming is fun and practice makes you better";

  showGame("Typing Race", `
    <p>Type the sentence below exactly.</p>
    <div class="typing-target">${sentence}</div>
    <textarea class="game-input" id="typingInput" rows="3" placeholder="Start typing here..." style="width:100%"></textarea>
    <p id="gameMessage" class="game-message">Timer starts when you type.</p>
    <button class="game-action" id="typingRestart">RESTART</button>
  `);

  const input = document.getElementById("typingInput");
  let started = false;
  let startTime = 0;
  let finished = false;

  input.addEventListener("input", () => {
    if (finished) return;
    if (!started && input.value.length) {
      started = true;
      startTime = Date.now();
    }

    if (input.value === sentence) {
      finished = true;
      const seconds = ((Date.now() - startTime) / 1000).toFixed(2);
      message(`Completed in ${seconds} seconds! 🏁`);
    } else {
      message("Keep typing...");
    }
  });

  document.getElementById("typingRestart").onclick = typingGame;
}

// 9. ODD ONE OUT
function oddGame() {
  showGame("Odd One Out", `
    <p>Find the emoji that is different.</p>
    <div class="choice-grid" id="oddChoices"></div>
    <p id="gameMessage" class="game-message">Find the odd one!</p>
  `);

  const pairs = [
    ["🐱", "🐶"], ["🍎", "🍌"], ["🚗", "🚲"],
    ["🌞", "🌙"], ["⚽", "🏀"], ["🐟", "🐸"]
  ];
  const [normal, odd] = randomItem(pairs);
  const oddIndex = Math.floor(Math.random() * 9);
  const area = document.getElementById("oddChoices");

  for (let i = 0; i < 9; i++) {
    const emoji = i === oddIndex ? odd : normal;
    const btn = actionButton(emoji, () => {
      if (i === oddIndex) message("Correct! You found it! 🎉");
      else message("Not quite! Try another one.");
    });
    btn.style.fontSize = "25px";
    area.appendChild(btn);
  }
}

// 10. QUICK COUNT
function countGame() {
  showGame("Quick Count", `
    <p>How many stars can you count?</p>
    <div class="big-number" id="countStars"></div>
    <div class="choice-grid" id="countChoices"></div>
    <p id="gameMessage" class="game-message">Choose the correct number.</p>
  `);

  const answer = Math.floor(Math.random() * 15) + 5;
  document.getElementById("countStars").textContent = "⭐ ".repeat(answer);

  const options = new Set([answer]);
  while (options.size < 4) {
    options.add(Math.max(1, answer + Math.floor(Math.random() * 9) - 4));
  }

  [...options].sort(() => Math.random() - 0.5).forEach(number => {
    document.getElementById("countChoices").appendChild(
      actionButton(number, () => {
        message(number === answer ? "Correct! Great counting! 🎉" : `Not quite. The answer was ${answer}.`);
      })
    );
  });
}

// OPEN GAMES
const games = {
  click: clickGame,
  reaction: reactionGame,
  guess: guessGame,
  rps: rpsGame,
  memory: memoryGame,
  math: mathGame,
  color: colorGame,
  typing: typingGame,
  odd: oddGame,
  count: countGame
};

document.querySelectorAll("[data-game]").forEach(button => {
  button.addEventListener("click", () => {
    const game = games[button.dataset.game];
    if (game) game();
  });
});

// CLOSE GAME WINDOW
function closeGame() {
  cleanupGame();
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  gameArea.innerHTML = "";
}

document.getElementById("closeModal").addEventListener("click", closeGame);

modal.addEventListener("click", event => {
  if (event.target === modal) closeGame();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("show")) closeGame();
});

// SEARCH AND CATEGORY FILTER
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cards = [...document.querySelectorAll(".game-card")];

function filterGames() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  let visible = 0;

  cards.forEach(card => {
    const matchesName = card.dataset.name.toLowerCase().includes(search);
    const matchesCategory = category === "all" || card.dataset.category === category;
    const show = matchesName && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });

  document.getElementById("noResults").hidden = visible !== 0;
}

searchInput.addEventListener("input", filterGames);
categoryFilter.addEventListener("change", filterGames);

// LIGHT / DARK THEME
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.getElementById("themeBtn").textContent =
    document.body.classList.contains("light") ? "🌙" : "☀️";
});

// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();
