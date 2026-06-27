const container = document.querySelector(".container");
const userPoints = document.querySelector(".userPoints");
const pcPoints = document.querySelector(".pcPoints");

container.addEventListener("click", (event) => {
  if (event.target.classList.contains("btn-jugada")) {
    const playerSelection = event.target.id;
    const computerChoice = getComputerChoice();
    playRound(playerSelection, computerChoice);
  }
});

function getComputerChoice() {
  const value = Math.floor(Math.random() * 3);
  if (value === 0) return "piedra";
  if (value === 1) return "papel";
  return "tijeras";
}

let humanScore = 0;
let computerScore = 0;
userPoints.textContent = "User Points: 0";
pcPoints.textContent = "PC Points: 0";

function playRound(humanChoice, computerChoice) {
  const result = document.querySelector(".result");

  if (humanChoice === computerChoice) {
    result.textContent = `Empate: Ambos eligieron ${humanChoice}`;
  } else if (computerChoice === "tijeras" && humanChoice === "piedra") {
    humanScore++;
    userPoints.textContent = `User Points: ${humanScore}`;
    result.textContent = `Ganas: la ${humanChoice} le gana a ${computerChoice}`;
  } else if (computerChoice === "papel" && humanChoice === "tijeras") {
    humanScore++;
    userPoints.textContent = `User Points: ${humanScore}`;
    result.textContent = `Ganas: la ${humanChoice} le gana a ${computerChoice}`;
  } else if (computerChoice === "piedra" && humanChoice === "papel") {
    humanScore++;
    userPoints.textContent = `User Points: ${humanScore}`;
    result.textContent = `Ganas: la ${humanChoice} le gana a ${computerChoice}`;
  } else {
    computerScore++;
    pcPoints.textContent = `PC Points: ${computerScore}`;
    result.textContent = `Perdistes: la ${computerChoice} le gana a ${humanChoice}`;
  }
  if (humanScore === 5 || computerScore === 5) {
    if (humanScore === 5) {
        result.textContent = "¡GANASTE EL JUEGO! Marcador: 5 - " + computerScore;
    } else {
        result.textContent = "PERDISTE EL JUEGO... Marcador: " + humanScore + " - 5";
    }
    humanScore = 0;
    computerScore = 0;
    userPoints.textContent = `User Points: 0`;
    pcPoints.textContent = `PC Points: 0`;
  }
}
