let input = document.getElementById("initial");
let input2 = document.getElementById("final");
let uInput = document.getElementById("input1");
let textResult = document.getElementById("message");
let butt1 = document.getElementById("button_1");
let resetBtn = document.getElementById("button_2");

let ini, final;
let correctNum;
let userGuess;

// generate random number
function generateRandom() {
    if (!isNaN(ini) && !isNaN(final)) {
        correctNum = Math.floor(Math.random() * (final - ini + 1)) + ini;
        console.log("Random number:", correctNum);
    }
}

// read initial value
input.addEventListener('input', () => {
    ini = parseInt(input.value);
    generateRandom();
});

// read final value
input2.addEventListener('input', () => {
    final = parseInt(input2.value);
    generateRandom();
});

// read user guess
uInput.addEventListener('input', () => {
    userGuess = parseInt(uInput.value);
});

// button click → compare
butt1.addEventListener("click", () => {
    result();
});

function result() {
    console.log("correctNum:", correctNum);
    console.log("userGuess:", userGuess);

    if (userGuess === correctNum) {
        textResult.innerText = "🎉 Congratulations, you guessed the number!";
    } 
    else if (userGuess < correctNum) {
        textResult.innerText = "⬆️ Guess is smaller";
    } 
    else {
        textResult.innerText = "⬇️ Guess is larger";
    }
}

function resetGame() {
    // clear inputs
    input.value = "";
    input2.value = "";
    uInput.value = "";

    // clear message
    textResult.innerText = "";

    // reset variables
    ini = undefined;
    final = undefined;
    userGuess = undefined;
    correctNum = undefined;

    console.log("Game reset");
}
resetBtn.addEventListener("click", resetGame);
