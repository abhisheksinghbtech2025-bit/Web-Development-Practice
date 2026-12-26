/* Create a game where you start with any random game number.
Ask the user to keep guessing the game number 
until the user enters correct value.*/

let random = Math.floor(Math.random() * 100) + 1;
let guess = Number(prompt("GUESS THE NUMBER BETWEEN 1 TO 100"));
while (true) {
    if (guess === random) {
        console.log("hurrey right answer");
        break;
    }
    else {
        console.log("wrommg answer");
        var next = Number(prompt("want to continue press 1 for exit 0"));
        while (true) {
            if (next === 0) {
                console.log("game over!!!!")
                break;
            }
            else if (next === 1) {
                guess = Number(prompt("Guess again"));
                break;
            }
            else
                console.log("invalid input");
            next = Number(prompt("Again want to continue press 1 for exit 0"));
        }

    }

    if (next == 0)
        break;
}

