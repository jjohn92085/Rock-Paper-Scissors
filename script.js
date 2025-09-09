let humanScore = 0;
let computerScore = 0;

// human picks an option from the prompt on screen
function getHumanChoice() {
  const humanChoice = prompt("Rock, Paper, or Scissors?");
  return humanChoice;
}

// computer picks an option

function getComputerChoice() {
  const choices = {
    1: "Rock",
    2: "Paper",
    3: "Scissors"
  };
  const number = Math.floor(Math.random() * 3) + 1;
  return choices[number];
}

// one round of play
function playRound(humanChoice, computerChoice) {
  const lowercaseChoice = humanChoice.toLowerCase();
  const lowercaseComputer = computerChoice.toLowerCase();

  if (lowercaseChoice === lowercaseComputer) {
    console.log("The game is tied: " + lowercaseChoice);
    return;
  }

  if (
    (lowercaseChoice === "rock" && lowercaseComputer === "scissors") ||
    (lowercaseChoice === "paper" && lowercaseComputer === "rock") ||
    (lowercaseChoice === "scissors" && lowercaseComputer === "paper")
  ) {
    console.log(`You win! ${lowercaseChoice} beats ${lowercaseComputer}`);
    humanScore++;
  } else {
    console.log(`You lose! ${lowercaseComputer} beats ${lowercaseChoice}`);
    computerScore++;
  }
}

//run the game for 5 rounds and reset the score counter each time

function playGame() {
  
  // scores reset to zero
  humanScore = 0;
  computerScore = 0;
  
  // the game is run for five rounds
  const fiveRounds =   
  function callPlayFiveRounds() {
    for (let i = 0; i < 5; i++) {
      const humanChoice = getHumanChoice();
      const computerChoice = getComputerChoice();
      playRound(humanChoice, computerChoice);
      }
    }

    callPlayFiveRounds();
}

playGame()