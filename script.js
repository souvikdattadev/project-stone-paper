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
    
    return str
}

console.log(getCompChoice());

function getHumanCHoice() {
    let humanChoice = prompt("Enter your choice")
}