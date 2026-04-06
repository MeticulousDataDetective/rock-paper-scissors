function getComputerChoice(){
    let choice;
    let random = Math.random()
    if(random>.6666)  choice="Rock";
    else if(random>.3333)  choice="Paper";
    else  choice="Scissors";
    return choice;
}
function playGame(){
    const scoreboard = document.createElement("div");
    const computermove = document.createElement("div");
    const hed = document.createElement("h2");
    hed.textContent = "You may Click the Button of your Move";
    document.body.append(hed);
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice){
        let computerChoice=getComputerChoice();
        if(humanChoice===computerChoice){
            console.log("This was unlikely:\t\t\tDraw!");
	    computermove.style.color = "grey";
	    computermove.textContent = `The Computer also plays ${computerChoice}`;
        }
        else{
            if(computerChoice==="Rock" && humanChoice==="Paper" || computerChoice==="Paper" && humanChoice==="Scissors" || computerChoice==="Scissors" && humanChoice==="Rock"){
                    console.log("You win!");
                    ++humanScore;
		    computermove.style.color = "blue";
		    computermove.textContent = `The Computer plays ${computerChoice}`;
            }
            else{
<<<<<<< HEAD
                    console.log(`"You LOSE! ${computerChoice} beats ${humanChoice}."`);
=======
                    console.log(`You LOSE! ${computerChoice} beats ${humanChoice}.`);
>>>>>>> rps-ui
                    ++computerScore;
		    computermove.style.color = "red";
		    computermove.textContent = `The Computer plays ${computerChoice}`;
            }
        }
	    console.log(humanScore,computerScore);
	    scoreboard.textContent = `Your score: ${humanScore}. Computer's score: ${computerScore}`;
	    document.body.append(computermove);
	    document.body.append(scoreboard);
    if(humanScore >= 5 || computerScore >= 5){
	    document.body.replaceChildren();
	    const scoreboard = document.createElement("div");
	    const computermove = document.createElement("div");
	    scoreboard.textContent = `Your score: ${humanScore}. The Computer's Score: ${computerScore}`;
	    computermove.style.color = "purple";
	    computermove.textContent = `The Computer played ${computerChoice}`;
	    document.body.append(computermove);
	    document.body.append(scoreboard);
	    const div = document.createElement("div");
	    div.style.color = "green";
	    div.style.fontSize = "60px";
	    if(humanScore>computerScore) div.textContent = "You Win!";
	    else if(computerScore>humanScore) div.textContent = "The Computer Wins!";
	    else div.textContent = "No one wins for a STALEMATE!";
	    document.body.append(div);
	    const reset = document.createElement("button");
	    reset.textContent = "Redo Game";
	    reset.addEventListener("click",() => {
	          document.body.replaceChildren();
		  playGame();
	    })
	    document.body.append(reset);
    }
 }
    const b = document.createElement("button");
    b.textContent = "Rock";
    document.body.append(b);
    const bu = document.createElement("button");
    bu.textContent = "Paper";
    document.body.append(bu);
    const but = document.createElement("button");
    but.textContent = "Scissors";
    document.body.append(but);
    const buttons = document.querySelectorAll("button");
    buttons.forEach((button) => {
	    button.addEventListener("click",(e) => {
		    playRound(button.textContent);
	    });
    })
}
playGame();
