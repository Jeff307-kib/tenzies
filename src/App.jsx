import { useState, useRef, useEffect } from "react"
import { nanoid } from "nanoid"
import { useWindowSize } from 'react-use'

import Die from "./Die"
import Confetti from 'react-confetti'

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice())
  const gameWon = dice.every(die => die.isHeld === true) &&
    dice.every(die => die.value === dice[0].value)
  const refButton = useRef(null)

  useEffect(() => {
    if (gameWon) {
      refButton.current?.focus()
    }
  }, [gameWon])


  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({ id: nanoid(), value: Math.ceil(Math.random() * 6), isHeld: false }))
  }

  function rollDice() {
    if (!gameWon) {
      setDice(prevDice => prevDice.map(die => {
        return die.isHeld === true ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      }))
    } else {
      setDice(generateAllNewDice())
    }
  }

  function hold(id) {
    setDice(prevDice => prevDice.map(die => {
      return id === die.id ? { ...die, isHeld: !die.isHeld } : die
    }))
  }
  
  const diceElements = dice.map(dieObj => <Die isGameWon={gameWon} key={dieObj.id} id={dieObj.id} value={dieObj.value} isHeld={dieObj.isHeld} func={hold} />)
  console.log(diceElements)

  const { width, height } = useWindowSize()

  return (
    <main>
      {gameWon ? <Confetti width={width} height={height} /> : null}
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="dice-container">
        {diceElements}
      </div>

      <button ref={refButton} className="roll-dice" onClick={rollDice}>{gameWon ? "Next Game" : "Roll"}</button>
    </main>
  )
}

export default App
