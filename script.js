function getCompChoice() {
    let choice = parseInt(Math.random() * 3);
    let str
    if (choice === 0) {
        str = "stone"
    } else if (choice === 1) {
        str = "paper"
    } else {
        str = "scissors"
    }
    console.log(str);
    
    return str
}

// console.log(getCompChoice());

function getHumanChoice() {
    let humanChoice = prompt("Enter your choice").toLowerCase()
    console.log(humanChoice)
    return humanChoice
}

getCompChoice()
getHumanChoice()

