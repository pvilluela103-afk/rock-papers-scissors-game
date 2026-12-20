function getcomputerchoice() {

let randomnumber = Math.random();
if (randomnumber < 0.33)
    {return "rock";}
else if (randomnumber < 0.66) 
    {return "paper";}
else  {return "scissors";}

}


function gethumanchoice() {

let humanchoice = prompt("Choose, Rock, Paper or Scissors").toLowerCase()

while (humanchoice !== "rock" &&
       humanchoice !== "paper" &&
       humanchoice !== "scissors"
) {humanchoice = prompt("Choose, Rock, Paper or Scissors").toLowerCase()}

return humanchoice;

}


function playround() {


let winner;
let computer = getcomputerchoice();
let human = gethumanchoice();


if (human === computer) { winner = "tie";}

else if ((human === "rock" && computer === "scissors") || 
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper") 
    )
    { winner = "human";}
else { winner = "computer";}         

        let objeto = {
        winner: winner,
        choicehuman: human,
        choicecomputer: computer


    }
        return objeto

}


let humanscore = 0;
let computerscore = 0;

for (let i = 0; i < 5; i++) {
    let resultado = playround();

if (resultado.winner === "human") 
    {humanscore++;
        console.log("Ganaste! la computadora eligió " + resultado.choicecomputer);
    }

else if (resultado.winner === "computer") 
    {computerscore++;
        console.log("¡Perdiste! la computadora eligió " + resultado.choicecomputer);
    }

else {console.log("Empate la computadora eligió " + resultado.choicecomputer);}

}

console.log("Humanscore: " + computerscore);
console.log("Computerscore: " + computerscore);

if (humanscore > computerscore)    
    {console.log("You win! computer score is: " + computerscore + " Your score: " + humanscore);}

else if (humanscore < computerscore)
     {console.log("You loose! computer score is: " + computerscore + " Your score: " + humanscore);}

else {console.log("Tie! your score " + humanscore + " Computer score: " + computerscore);}