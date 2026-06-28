function getComputerChoice(){
    let randomNum = Math.round(Math.random() * 3)
    if (randomNum === 1) {
        return 'rock'
    } else if (randomNum ===2){
        return 'paper'
    } else {
        return 'scissors'
    }
}

function getHumanChoice(){
    let humanChoice = prompt('Enter either Rock, Paper, or Scissors')
    return humanChoice
}



function playGame(){

    const humanSelection = getHumanChoice()
    const computerSelection = getComputerChoice()
    let resultMsg = ''
    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toLowerCase()
        if (humanChoice === computerChoice) {
            resultMsg= "It's a tie!"
        } else if (humanChoice === 'rock' && computerChoice === 'scissors'){
            humanScore++
            resultMsg= "You win!"
        } else if (humanChoice === 'paper' && computerChoice === 'rock') {
            humanScore++
            resultMsg= "You win!"
        } else if (humanChoice === 'scissors' && computerChoice === 'paper') {
            humanScore++
            resultMsg= "You win!"
        } else {
            computerScore++
            resultMsg= "Computer wins!"
        }

        return resultMsg + " Score (Human:Computer): " + humanScore + ":" + computerScore
    
    }

    console.log(playRound(humanSelection, computerSelection))
}

let humanScore = 0 
let computerScore = 0 

playGame()
playGame()
playGame()
playGame()
playGame()