// Toglogchiin eeljiig hadgalah huvisagc, player1 0, player 2 1
var activePlayer = 1;

// Toglogchiin tsugluulsan onoog hadgalah huvisagc 
var scores = [0, 0];

// Toglogchiin eeljindee tsugluulj baigaa onoog hadgalah huvisagc
var roundScore = 0;

// Shoonii ali talaaraa buusniig hadgalah huvisagc heregtei, 1-6 gesen utgiig huvisagcid sanamsarguiger vvsgej ogno.
var dice = Math.floor(Math.random() * 6) + 1;
// Programm ehelehed beldey
document.querySelector("#score-0").textContent = "0";
document.querySelector("#score-1").textContent = "0";

document.querySelector("#current-0").textContent = "0";
document.querySelector("#current-1").textContent = "0";
console.log("dice: " + dice);