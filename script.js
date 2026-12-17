// DOM selections
const choices = document.querySelectorAll(".selection-div img");

// declare variables
let humanChoice = "";
let compChoice = "";
let compScore = 0;
let humanScore = 0;

choices.forEach((choice) => {
  choice.addEventListener("click", (e) => {
    humanChoice = e.target.alt;
    // console.log(e.target.alt);
    // console.log(humanChoice);
    getCompChoice();
  });
});

function getCompChoice() {
  let compSelection = parseInt(Math.random() * 3);
  if (compSelection === 0) {
    compChoice = "stone";
  } else if (compSelection === 1) {
    compChoice = "paper";
  } else {
    compChoice = "scissors";
  }
  // console.log("comp:-" ,compChoice);
  return compChoice;
}

// function playRound(getCompChoice, getHumanChoice) {
//   if (getCompChoice == getHumanChoice) {
//     console.log(`DRAW! both selected ${getCompChoice}`);
//     console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
//   } else {
//     if (getCompChoice == "stone" && getHumanChoice == "paper") {
//       humanScore++;
//       console.log("Human Win");
//       console.log(
//         `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
//       );
//       console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
//     } else if (getCompChoice == "paper" && getHumanChoice == "scissors") {
//       humanScore++;
//       console.log("Human Win");
//       console.log(
//         `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
//       );
//       console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
//     } else if (getCompChoice == "scissors" && getHumanChoice == "stone") {
//       humanScore++;
//       console.log("Human Win");
//       console.log(
//         `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
//       );
//       console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
//     } else {
//       compScore++;
//       console.log("Computer Win");
//       console.log(
//         `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
//       );
//       console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
//     }
//   }
//   console.log(`Round No- ${totalRound -1}`);
//   playGame();
// }

// function playGame() {
//   if (totalRound <= 5) {
//     totalRound++;
//     playRound(getCompChoice(), getHumanChoice());
//   }
// }

// playGame();
