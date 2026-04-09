// function to get a random computer choice
function getComputerChoice() {
    const randomNum = Math.floor((Math.random() * 3));

    if (randomNum === 0) {
        return "Rock";
    }

    if (randomNum === 1) {
        return "Paper";
    }

    return "Scissor";
}

// get human choice
function getHumanChoice() {
    const humanChoice = prompt("Rock, paper, Scissors. Choose one!");
    console.log(humanChoice);
    return humanChoice;
}

//play a single round
function playRound(humanChoice, computerChoice) {
    
    //storing human choice with first letter capital
    humanChoice = String(humanChoice).charAt(0).toUpperCase() + String(humanChoice).slice(1);

    if (humanChoice === computerChoice) {
        console.log("It's a draw!");
        return "draw";
    }

    if (humanChoice === "Rock" && computerChoice === "Paper") {
        console.log("You lose! Paper beats Rock.");
        return "lose";
    }

    if (humanChoice === "Rock" && computerChoice === "Scissor") {
        console.log("You win! Rock beats Scissor.");
        return "win";
    }

    if (humanChoice === "Paper" && computerChoice === "Rock") {
        console.log("You win! Paper beats Rock.");
        return "win";
    }

    if (humanChoice === "Paper" && computerChoice === "Scissor") {
        console.log("You lose! Scissor beats Paper.");
        return "lose";
    }

    if (humanChoice === "Scissor" && computerChoice === "Rock") {
        console.log("You lose! Rock beats Scissor.");
        return "lose";
    }

    if (humanChoice === "Scissor" && computerChoice === "Paper") {
        console.log("You win! Scissor beats paper.");
        return "win";
    }

    console.log("Please enter correct value.");
}

function playGame() {

    //initialize score variables for both computer and human
    let humanScore = 0;
    let computerScore = 0;
    
    //run the round 5 times
    for (i = 0; i < 5; i++) {
        // get the choices for each round of game
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        // run the round and get the result in roundResult variable
        const roundResult = playRound(humanSelection, computerSelection);

        if (roundResult === "win") {
            humanScore++;
        }

        if (roundResult === "lose") {
            computerScore++;
        }

        // At the end of each round display scores
        console.log("Round " + (i + 1) + " ends.");
        console.log("Human Score: " + humanScore);
        console.log("Computer Score: " + computerScore);
    }

    // displaying result of the game after 5 rounds.
    if (humanScore === computerScore) {
        console.log("Game drawn!");
    } else if(humanScore > computerScore) {
        console.log("You win the game!");
    } else {
        console.log("You lose the game!");
    }
}

// instance to play the game
playGame();