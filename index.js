function getComputerChoice() {
    const value = Math.floor(Math.random() * 3);
    if (value === 0) return "piedra";
    if (value === 1) return "papel";
    return "tijeras";
}

function getHumanChoice() {
    const input = prompt("Elige: Piedra, Papel o Tijeras").toLowerCase();
    if (input === "piedra" || input === "papel" || input === "tijeras") {
        return input;
    }
    return null;
}

let humanScore = 0;
let computerScore = 0;
const playGame = 5;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`Empate: Ambos eligieron ${humanChoice}`);
    } else if (
        (humanChoice === "piedra" && computerChoice === "tijeras") ||
        (humanChoice === "papel" && computerChoice === "piedra") ||
        (humanChoice === "tijeras" && computerChoice === "papel")
    ) {
        humanScore++;
        console.log(`Ganaste esta ronda: ${humanChoice} vence a ${computerChoice}`);
    } else {
        computerScore++;
        console.log(`Perdiste esta ronda: ${computerChoice} vence a ${humanChoice}`);
    }
}

for (let i = 0; i < playGame; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    if (humanSelection !== null) {
        playRound(humanSelection, computerSelection);
        console.log(`Marcador -> Humano: ${humanScore} | PC: ${computerScore}`);
    } else {
        console.log("Entrada inválida, ronda no contada.");
        i--;
    }
}

console.log("--- Juego Terminado ---");
console.log(`Marcador Final: Humano ${humanScore} - Computadora ${computerScore}`);
if (humanScore > computerScore) {
    console.log("¡Felicidades, ganaste el juego!");
} else if (humanScore < computerScore) {
    console.log("La computadora ganó el juego.");
} else {
    console.log("Es un empate final.");
}