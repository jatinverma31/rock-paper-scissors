//declaring score variables
let humanScore = 0;
let computerScore = 0;
let gameOver = false;
let roundNum = 0;

//declaring variables to reference elements from HTML
const resultDiv = document.querySelector(".result");
const scoreDiv = document.querySelector(".score");
const roundDiv = document.querySelector(".round");
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorBtn = document.querySelector("#scissor");

// adding event listener for page buttons choices
rockBtn.addEventListener("click", () => {
    playRound("Rock", getComputerChoice());
});

paperBtn.addEventListener("click", () => {
    playRound("Paper", getComputerChoice());
});

scissorBtn.addEventListener("click", () => {
    playRound("Scissor", getComputerChoice());
});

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

//play a single round
function playRound(humanChoice, computerChoice) {

    if (gameOver) {
        return;
    }
    let resultText = "";
    let result = "";
    if (humanChoice === computerChoice) {
        resultText = "Draw";
        result = "draw";
    }

    if (humanChoice === "Rock" && computerChoice === "Paper") {
        resultText = "You lose! Paper beats Rock.";
        result = "lose";
    }

    if (humanChoice === "Rock" && computerChoice === "Scissor") {
        resultText = "You win! Rock beats Scissor.";
        result = "win";
    }

    if (humanChoice === "Paper" && computerChoice === "Rock") {
        resultText = "You win! Paper beats Rock.";
        result = "win";
    }

    if (humanChoice === "Paper" && computerChoice === "Scissor") {
        resultText = "You lose! Scissor beats Paper.";
        result = "lose";
    }

    if (humanChoice === "Scissor" && computerChoice === "Rock") {
        resultText = "You lose! Rock beats Scissor.";
        result = "lose";
    }

    if (humanChoice === "Scissor" && computerChoice === "Paper") {
        resultText = "You win! Scissor beats Paper.";
        result = "win";
    }

    // update score
    if (result === "win") humanScore++;
    if (result === "lose") computerScore++;

    // display round winner on page
    const para = document.createElement("p");
    para.textContent = resultText;
    resultDiv.appendChild(para);

    // update Rounds played count
    roundNum++;
    roundDiv.textContent = `Rounds played: ${roundNum}`;

    // show score
    scoreDiv.textContent = `You: ${humanScore}, Computer: ${computerScore}`;

    //check game over status
    if (humanScore === 5 || computerScore === 5) {
        gameOver = true;

        const finalMsg = document.createElement("h2");
        finalMsg.textContent = (humanScore === 5)
        ? "You won the game."
        : "Computer won the game.";

        resultDiv.appendChild(finalMsg);
    }
}