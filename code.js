function updateText() { //Main function: runs one round of the dice game
    const playerRoll = Math.floor(Math.random() * 6) + 1; //Random int 1-6 for the player
    const casinoRoll = Math.floor(Math.random() * 6) + 1; //Random int 1-6 for the casino

    let resultMessage = 'you rolled a ${playerRoll}. Casino rolled a ${casinoRoll}. '; //start building the message

    //Intentional Logic Error: the win/lose conditions are reversed
    if (playerRoll > casinoRoll) { //If player runs higher
        resultMessage += "You lose!"; //This should say "You win!"
 } else if (playerRoll < casinoRoll) { //This casino runs higher
    resultMessage += "You Win!"; //This should say you lose
 } else {
 resultMessage += "It's a Tie!"; //Correct for equal rolls
 }

 document.getElementById("gameResult").innerText = resultMessage; //Write result to the page
}

function displayUserMessage(name) { //Helper function with PARAMETER "name"
    const message = 'Good luck, ${name}! Lets see if fortune favors you today'
document.getElementById("userMessage").innerText = message; //Output to #userMessage div
}
