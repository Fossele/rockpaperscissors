import './App.css'
import paper from './assets/images/icon-paper.svg'
import rock from './assets/images/icon-rock.svg'
import scissor from './assets/images/icon-scissors.svg'
import rules from './assets/images/image-rules.svg'
import triangle from './assets/images/bg-triangle.svg'
import logo from './assets/images/logo.svg'
import { useState } from "react"
import { useEffect } from "react"


function Score_board({ playerScore }) {
  return (
    <div className='box'>
      <div className='option'>
        <img src={logo} alt='Error' />
      </div>
      <div className='scoreBox'>
        <p className='scoreText'>Score</p>
        <p className="score">{playerScore}</p>
      </div>
    </div>
  )
}

function Rules() {
  return (
    <div className='showrule'>
      <p>RULES</p>
      <img src={rules} alt='error' />
    </div>
  )
}

function Paper() {
  return (
    <div className='paper'>
      <img src={paper} />
    </div>
  )
}

function Rock() {
  return (
    <div className='rock'>
      <img src={rock} />
    </div>
  )
}

function Scissors() {
  return (
    <div className='scissors'>
      <img src={scissor} />
    </div>
  )
}

const Option = ({ setPlayerChoice, setRound, round, playerChoice, computerChoice, result }) => {
  const [play, setPlay] = useState(true);

  const gameObj = {
    "scissors": <Scissors />,
    "rock": <Rock />,
    "paper": <Paper />
  }



  {
    if (play) {
      return (<div className='state1'>

        <button className='vertice1' onClick={() => { setPlayerChoice("scissors"); setRound(round + 1); setPlay(false) }}>
          <Scissors />
        </button>
        <button className='vertice2' onClick={() => { setPlayerChoice("rock"); setRound(round + 1); setPlay(false) }}>
          <Rock />
        </button>
        <button className='vertice3' onClick={() => { setPlayerChoice("paper"); setRound(round + 1); setPlay(false) }}>
          <Paper />
        </button>
      </div>)
    } else return (
      <div className='state2'>
        <div className='player'>
          <p>You Picked</p>{gameObj[playerChoice]}
        </div>
        <div>
          <div className='rules'>{result}</div>
          <button className='rules' onClick={() => { setPlay(true); }}>Play Again</button>
        </div>
        <div className='player'>
          <p>The House Picked</p>{gameObj[computerChoice]}
        </div>
      </div>)
  }

}


const Game = () => {
  const [showRule, setShowRule] = useState(false);
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerScore, setComputerScore] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);
  const [round, setRound] = useState(0);
  const [result, setResult] = useState("");
  const [passChoice, setPassChoice] = useState("");
  let computerChoice = "";

  //on first run the fuction is comp immediatelly called but not the 

  function handleGame(computerScore, playerScore) {
    const option = ["rock", "paper", "scissors"];
    let computerChoiceIndex = Math.floor(Math.random() * 3);
    computerChoice = option[computerChoiceIndex];

    // console.log(computerChoiceIndex + "Computer: " + computerChoice + " Player: " + playerChoice)

    if (playerChoice == "paper" && computerChoice == "rock") {
      setPlayerScore(playerScore + 1);
      setResult("You Win");
    }
    if (playerChoice == "scissors" && computerChoice == "paper") {
      setPlayerScore(playerScore + 1);
      setResult("You Win");
    }
    if (playerChoice == "rock" && computerChoice == "scissors") {
      setPlayerScore(playerScore + 1);
      setResult("You Win");
    }
    if (computerChoice == "paper" && playerChoice == "rock") {
      setComputerScore(computerScore + 1);
      setResult("House Win");
    }
    if (computerChoice == "scissors" && playerChoice == "paper") {
      setComputerScore(computerScore + 1);
      setResult("House Win");
    }
    if (computerChoice == "rock" && playerChoice == "scissors") {
      setComputerScore(computerScore + 1);
      setResult("House Win");
    }

    if (computerChoice == playerChoice) {
      console.log("draw");
      setResult("Draw");
    }
  }

  useEffect(() => {

    if (playerChoice !== "") {
      handleGame(computerScore, playerScore);
    }
    setPassChoice(computerChoice)
  }, [round, playerChoice]);

  return (
    <div className='container'>
      <Score_board playerScore={playerScore} />

      <div className='main'>


        <Option setPlayerChoice={setPlayerChoice} setRound={setRound} round={round} playerChoice={playerChoice} computerChoice={passChoice} result={result} />

        {showRule && <Rules />}


      </div>

      <button className='rules_btn edge' onClick={() => { setShowRule(!showRule) }}>Rules</button>
    </div>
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
