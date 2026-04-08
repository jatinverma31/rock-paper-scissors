function getComputerChoice() {
    let randomNum = Math.floor((Math.random() * 3));

    if (randomNum === 0) {
        return "Rock";
    }

    if (randomNum === 1) {
        return "Paper";
    }

    return "Scissors";
}