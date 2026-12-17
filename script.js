// DOM selections
const choices = document.querySelectorAll(".selection-div img");
const yourChoiceOutput = document.querySelector("#your-choice-output");
const compChoiceOutput = document.querySelector("#comp-choice-output");
const winLose = document.querySelector("#win-lose");
const yourScore = document.querySelector("#your-score > span");
const compScore = document.querySelector("#comp-score > span");
const newGameBtn = document.querySelector("#new-game-btn");

// declare variables
let humanChoice = "";
let compChoice = "";
let totalCompScore = 0;
let totalHumanScore = 0;
let isGameOver = false;

choices.forEach((choice) => {
  choice.addEventListener("click", (e) => {
    if (isGameOver) return;
    humanChoice = e.target.alt;
    yourChoiceOutput.textContent =
      humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
    getCompChoice();
    playRound(compChoice, humanChoice);
    getWinner();
  });
});

function getCompChoice() {
  let compSelection = parseInt(Math.random() * 3);
  if (compSelection === 0) {
    compChoice = "stone";
    compChoiceOutput.textContent = "Stone";
  } else if (compSelection === 1) {
    compChoice = "paper";
    compChoiceOutput.textContent = "Paper";
  } else {
    compChoice = "scissors";
    compChoiceOutput.textContent = "Scissors";
  }
  return compChoice;
}

function playRound(compChoice, humanChoice) {
  if (compChoice === humanChoice) {
    winLose.textContent = `DRAW!! Both selected ${compChoice}`;
  } else {
    if (compChoice === "stone" && humanChoice === "paper") {
      winLose.textContent = `You Win! Paper beats Stone`;
      totalHumanScore++;
    } else if (compChoice === "paper" && humanChoice === "scissors") {
      winLose.textContent = `You Win! Scissors beat Paper`;
      totalHumanScore++;
    } else if (compChoice === "scissors" && humanChoice === "stone") {
      winLose.textContent = `You Win! Stone beats Scissors`;
      totalHumanScore++;
    } else {
      if (compChoice === "scissors") {
        winLose.textContent = `Computer Win! ${compChoice} beat ${humanChoice}`;
      } else {
        winLose.textContent = `Computer Win! ${compChoice} beats ${humanChoice}`;
      }
      totalCompScore++;
    }
  }
  displayScore(totalCompScore, totalHumanScore);
}

function displayScore(totalCompScore, totalHumanScore) {
  compScore.textContent = totalCompScore;
  yourScore.textContent = totalHumanScore;
}

function getWinner() {
  if (totalCompScore === 5) {
    winLose.textContent = "Computer Won the match";
    winLose.classList.remove("green");
    winLose.classList.add("bold");
  }
  if (totalHumanScore === 5) {
    winLose.textContent = "Congratulation!! You Won the match";
    winLose.classList.remove("green");
    winLose.classList.add("bold");
  }
  if (totalCompScore === 5 || totalHumanScore === 5) {
    endGame();
  }
}

function endGame() {
  isGameOver = true;
  choices.forEach((choice) => {
    choice.classList.add("gameOver");
  });
}

newGameBtn.addEventListener("click", () => {
  winLose.classList.remove("bold");
  winLose.textContent = "";
  totalCompScore = 0;
  totalHumanScore = 0;
  yourChoiceOutput.textContent = "";
  compChoiceOutput.textContent = "";
  compScore.textContent = 0;
  yourScore.textContent = 0;
  isGameOver = false;
  choices.forEach((choice) => {
  choice.classList.remove("gameOver");
    winLose.classList.remove("bold");
    winLose.classList.add("green");
  });
});
