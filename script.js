let totalRound = 1;

function getCompChoice() {
  let choice = parseInt(Math.random() * 3);
  let str;
  if (choice === 0) {
    str = "stone";
  } else if (choice === 1) {
    str = "paper";
  } else {
    str = "scissors";
  }
  return str;
}

function getHumanChoice() {
  return humanChoice;
}

let compScore = 0;
let humanScore = 0;

function playRound(getCompChoice, getHumanChoice) {
  if (getCompChoice == getHumanChoice) {
    console.log(`DRAW! both selected ${getCompChoice}`);
    console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
  } else {
    if (getCompChoice == "stone" && getHumanChoice == "paper") {
      humanScore++;
      console.log("Human Win");
      console.log(
        `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
      );
      console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
    } else if (getCompChoice == "paper" && getHumanChoice == "scissors") {
      humanScore++;
      console.log("Human Win");
      console.log(
        `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
      );
      console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
    } else if (getCompChoice == "scissors" && getHumanChoice == "stone") {
      humanScore++;
      console.log("Human Win");
      console.log(
        `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
      );
      console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
    } else {
      compScore++;
      console.log("Computer Win");
      console.log(
        `Human Choose:- ${getHumanChoice} AND Computer Choose- ${getCompChoice}`,
      );
      console.log(`Score:- Human- ${humanScore} AND Computer- ${compScore}`);
    }
  }
  console.log(`Round No- ${totalRound -1}`);
  playGame();
}

function playGame() {
  if (totalRound <= 5) {
    totalRound++;
    playRound(getCompChoice(), getHumanChoice());
  }
}

playGame();
