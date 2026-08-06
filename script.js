// Variables to control game state
let gameRunning = false; // Keeps track of whether game is active or not
let dropMaker; // Will store our timer that creates drops regularly
let timeInt;
let points = 0;
let time;
let drops = [];
let difficulty; // initialize difficulty

const score = document.getElementById("score");
const timer = document.getElementById("time");
const endScreen = document.getElementById("end-screen");
const disPoints = document.getElementById("points");
const titleScreen = document.getElementById("titleScreen");
const wrapper = document.getElementById("game-wrapper");
const difficultyDisplay = document.getElementById("difficulty");
const winScreen = document.getElementById("win");
const loseScreen = document.getElementById("lose");

// audio variables
const goodDropSound = document.getElementById("good-drop-sound");
const badDropSound = document.getElementById("bad-drop-sound");

// Wait for button click to start the game
const startBtn = document.getElementById("start-btn");
startBtn.addEventListener("click", startGame);

function startGame() {
  // Prevent multiple games from running at once
  if (gameRunning) return;

  gameRunning = true;

  startBtn.disabled = false;
  startBtn.style.backgroundColor = "#19639f";
  endScreen.style.display = "none";
  startBtn.style.cursor = "pointer";

  // Create new drops every second (1000 milliseconds)
  dropMaker = setInterval(generateDrop, 1000);

  let tempTime;
  if (difficulty == 1) { // easy
    time = tempTime = 45;
  } else if (difficulty == 2) { // medium
    time = tempTime = 30;
  } else { // hard
    time = tempTime = 20;
  }
  timer.innerText = time;

  // decrease timer
  timeInt = setInterval(function() {
    time--;
    timer.innerText = time;
    if (time == 0) {
      clearInterval(timeInt);
      clearInterval(dropMaker);
      if (points >= 20) {
        winScreen.style.display = "block";
        loseScreen.style.display = "none";
      } else {
        winScreen.style.display = "none";
        loseScreen.style.display = "block";
      }
      displayEndScreen();
      points = 0;
      score.innerText = points;
      time = tempTime;
      timer.innerText = time;
      gameRunning = false;
    }
  }, 1000);
}

function generateDrop() {
  let goodDrop;
  if (difficulty == 1) { // easy: 80% good drops
    goodDrop = Math.random() > 0.2;
  } else if (difficulty == 2) { // medium: 65% good drops
    goodDrop = Math.random() > 0.35;
  } else { // hard: 55% good drops
    goodDrop = Math.random() > 0.45;
  }

  if (goodDrop) {
    createDrop();
  } else {
    createBadDrop();
  }
}

function createDrop() {
  // Create a new div element that will be our water drop
  const drop = document.createElement("img");
  drop.className = "water-drop";
  drop.src = "img/good-drop.png";

  // Make drops different sizes for visual variety
  const initialSize = 70;
  const sizeMultiplier = Math.random() * 0.8 + 0.5;
  const size = initialSize * sizeMultiplier;
  const dropPoints = Math.round(size/20); // points for each drop is calculated using the drop's size rounded to the nearest int
  drop.style.width = drop.style.height = `${size}px`;

  // Position the drop randomly across the game width
  // Subtract 60 pixels to keep drops fully inside the container
  const gameWidth = document.getElementById("game-container").offsetWidth;
  const xPosition = Math.random() * (gameWidth - 60);
  drop.style.left = xPosition + "px";

  // Make drops fall for 4 seconds
  drop.style.animationDuration = "4s";

  // Add the new drop to the game screen
  document.getElementById("game-container").appendChild(drop);
  drops.push(drop);

  // when a drop is clicked, remove it, and add 
  drop.addEventListener("click", () => {
    points += dropPoints;
    score.innerText = points;
    goodDropSound.currentTime = 0; // Reset the audio to the start
    goodDropSound.play(); // Play the sound effect
    drop.remove();
  });

  // Remove drops that reach the bottom (weren't clicked)
  drop.addEventListener("animationend", () => {
    drop.remove(); // Clean up drops that weren't caught
  });
}

function createBadDrop() {
    // Create a new div element that will be our water drop
  const drop = document.createElement("img");
  drop.className = "bad-drop";
  drop.src = "img/bad-drop.png";

  // Make drops different sizes for visual variety
  const initialSize = 70;
  const sizeMultiplier = Math.random() * 0.8 + 0.5;
  const size = initialSize * sizeMultiplier;
  const dropPoints = Math.round(size/20); // points lost for each drop is calculated using the drop's size rounded to the nearest int
  drop.style.width = drop.style.height = `${size}px`;

  // Position the drop randomly across the game width
  // Subtract 60 pixels to keep drops fully inside the container
  const gameWidth = document.getElementById("game-container").offsetWidth;
  const xPosition = Math.random() * (gameWidth - 60);
  drop.style.left = xPosition + "px";

  // Make drops fall for 4 seconds
  drop.style.animationDuration = "4s";

  // Add the new drop to the game screen
  document.getElementById("game-container").appendChild(drop);
  drops.push(drop);

  // when a drop is clicked, remove it, and add 
  drop.addEventListener("click", () => {
    if (points - dropPoints >= 0) {
      points -= dropPoints;
    } else {
      points = 0;
    }
    score.innerText = points;
    badDropSound.currentTime = 0.5; // Reset the audio to the start
    badDropSound.play(); // Play the sound effect
    drop.remove();
  });

  // Remove drops that reach the bottom (weren't clicked)
  drop.addEventListener("animationend", () => {
    drop.remove(); // Clean up drops that weren't caught
  });
}

function displayEndScreen() {
  disPoints.innerText = points; 
  endScreen.style.display = "block";
  startBtn.disabled = true;
  startBtn.style.backgroundColor = "#d0d0d0";
  startBtn.style.cursor = "not-allowed";
}

function showTitleScreen() {
  titleScreen.style.display = "block";
  wrapper.style.display = "none";
  endScreen.style.display = "none";
  startBtn.disabled = false;
  startBtn.style.backgroundColor = "#19639f";
  startBtn.style.cursor = "pointer";
}

function setDifficulty(d) {
  difficulty = d;
  titleScreen.style.display = "none";
  wrapper.style.display = "flex";
  if (difficulty == 1) {
    difficultyDisplay.innerText = "Easy";
  } else if (difficulty == 2) {
    difficultyDisplay.innerText = "Medium";
  } else {
    difficultyDisplay.innerText = "Hard";
  }
}