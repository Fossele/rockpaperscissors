import './App.css'
import paper from './assets/images/icon-paper.svg'
import rock from './assets/images/icon-rock.svg'
import scissor from './assets/images/icon-scissors.svg'
import rules from './assets/images/image-rules.svg'
import triangle from './assets/images/bg-triangle.svg'
import { useState } from "react"
import { useEffect } from "react"






function Score_board({ computerScore, playerScore }) {

  return (
    <div className='box'>
      <div className='option'><p>ROCK</p> <p>PAPER</p> <p>SCISSORS</p></div>
      <div className='score'><p>Player's Score: {playerScore}</p> <p>Computer's Score: {computerScore}</p> </div>
    </div>
  )
}

function Rules() {
  return (
    <div className='showrule'>
      <img src={rules} alt='error' />
    </div>
  )
}

function Paper() {
  return (
    <div className='paper'><img src={paper} /></div>
  )
}

function Rock() {
  return (
    <div className='rock'><img src={rock} /></div>
  )
}

function Scissors() {
  return (
    <div className='scissors' ><img src={scissor} /></div>
  )
}

const Option = ({ setPlayerChoice, setComputerChoice, setRound, round, playerChoice, computerChoice}) => {
 const [play, setPlay] = useState(true);

 const gameObj ={
  "scissors": <Scissors />,
  "rock": <Rock/>,
  "paper":<Paper/>
 }

  
    { if(play){return(<div>
     <button onClick={() => {setPlayerChoice("scissors"); setRound(round+1); setPlay(false)}}> <Scissors /></button>
    <button onClick={() => {setPlayerChoice("rock"); setRound(round+1);setPlay(false)} }><Rock /></button>
    <button onClick={() =>{ setPlayerChoice("paper"); setRound(round+1);setPlay(false)}}><Paper /></button>
      </div>)}else return(
        <div>
         {gameObj[playerChoice]}
         {gameObj[computerChoice]}
         <button className='rules' onClick={() => {setPlay(true); setComputerChoice("");setPlayerChoice("")}}>Play Again</button>
      </div>)}

    }
    

const Game = () => {
  const [showRule, setShowRule] = useState(false);
  // const [userscore, setUserScore] = useState(0)
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [computerScore, setComputerScore] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);
  const [round, setRound] = useState(0);

  function handleGame(playerChoice, computerScore, playerScore) {
    const option = ["rock", "paper", "scissors"]
    let computerChoiceIndex = Math.floor(Math.random() * 3);
    setComputerChoice(option[computerChoiceIndex]);

    console.log("Computer: "+ computerChoice + " Player: " + playerChoice)

    if (playerChoice == "paper" && computerChoice == "rock") {
      setPlayerScore(playerScore+1);
    } 
    
    if (playerChoice == "scissors" && computerChoice == "paper") {
      setPlayerScore(playerScore+1);
    } 
    
    if (playerChoice == "rock" && computerChoice == "scissors") {
      setPlayerScore(playerScore+1);
    } 
    
    if (playerChoice == computerChoice) {
      alert("a draw");
    }
     
    if (playerChoice != computerChoice && playerChoice != "paper" && playerChoice != "scissors" && playerChoice != "rock") {
      setComputerScore(computerScore+1);
    }

  }

  useEffect(() => { 
                    handleGame(playerChoice, computerScore,playerScore);
  }, [round]);

  return (
    <>
      <Score_board computerScore={computerScore} playerScore={playerScore}/>
      <div className='main'>
        <img src={triangle} className='image' />

        <Option setPlayerChoice={setPlayerChoice} setComputerChoice={setComputerChoice} setRound = {setRound} round = {round} playerChoice={playerChoice} computerChoice={computerChoice}/>


        {showRule && <Rules />}

        <button className='rules' onClick={() => { setShowRule(true)}}>Rules</button>
      </div>


    </>
  )
}

function App() {



  return (
    <>
      <Game />
    </>
  )
}

export default App
