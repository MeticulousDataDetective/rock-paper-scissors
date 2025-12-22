function getComputerChoice(){
    let choice;
    if(Math.random()>.66)  choice="ROCK";
    else if(Math.random()>.33)  choice="PAPER";
    else  choice="SCISSORS";
    return choice;
}
function getHumanChoice(){
    const choice=prompt("What is your move?");
    return choice;
}
function playGame(){
    let humanScore = computerScore = 0;
    function playRound(humanChoice,computerChoice){
        if(humanChoice===computerChoice){
            console.log("This was unlikely:\t\t\tDraw!");
        }
        else{
            if(computerChoice==="ROCK" && humanChoice==="PAPER" || computerChoice==="PAPER" && humanChoice==="SCISSORS" || computerChoice==="SCISSORS" && humanChoice==="ROCK"){
                    console.log("You win!");
                    ++humanScore;
            }
            else{
                    console.log(`"You LOSE! ${computerChoice} beats ${humanChoice}."`);
                    ++computerScore;
            }
        }
    }
    for(let i=0;i<5;++i){
        let humnChoice=getHumanChoice().toUpperCase();
        let compChoice=getComputerChoice();
        playRound(humnChoice,compChoice);
    }
    if(humanScore>computerScore)console.log("You TRIUMPH!");
    else if(computerScore>humanScore)console.log("The computer TRIUMPHS!");
    else console.log("STALEMATE");
}
playGame();
