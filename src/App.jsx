import { useState, useRef, useEffect } from "react"
import Die from "./Die"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

export default function App() {
    const [dice, setDice] = useState(() => generateAllNewDice(0))
    const [rollCount, setRollCount] = useState(0)
    const [timer, setTimer] = useState(0)
    const [isRunning, setIsRunning] = useState(false)
    const intervalRef = useRef(null)
    const buttonRef = useRef(null)

    const gameWon = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value)
        
    useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
        }
    }, [gameWon])

    useEffect(() => {
        if (isRunning && !gameWon) {
            intervalRef.current = setInterval(() => {
                setTimer(prev => prev + 1)
            }, 1000)
        } else {
            clearInterval(intervalRef.current)
        }
        return () => clearInterval(intervalRef.current)
    }, [isRunning, gameWon])

    function generateAllNewDice(num) {
        return new Array(10)
            .fill(0)
            .map(() => ({
                value: num === 0 ? 0 : Math.ceil(Math.random() * 6),
                isHeld: false,
                id: nanoid()
            }))
    }
    
    function rollDice() {
        if (!isRunning) {
            setRollCount(1)
            setIsRunning(true)
            setDice(generateAllNewDice())
        } else if (!gameWon) {
            setDice(oldDice => oldDice.map(die =>
                die.isHeld ?
                    die :
                    { ...die, value: Math.ceil(Math.random() * 6) }
            ))
            setRollCount(count => count + 1)
        } else {
            setDice(generateAllNewDice())
            setRollCount(1)
            setTimer(0)
        }
    }

    function hold(id) {
        setDice(oldDice => oldDice.map(die =>
            die.id === id ?
                { ...die, isHeld: !die.isHeld } :
                die
        ))
    }

    const diceElements = dice.map(dieObj => (
        <Die
            key={dieObj.id}
            value={dieObj.value}
            isHeld={dieObj.isHeld}
            hold={() => hold(dieObj.id)}
            disabled={!isRunning || gameWon}
        />
    ))

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, "0")}`
    }

    return (
        <main>
            {gameWon && <Confetti />}
            <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
            </div>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="stats">
                <div><strong>Rolls:</strong> {rollCount}</div>
                <div><strong>Time:</strong> {formatTime(timer)}</div>
            </div>
            <div className="dice-container">
                {diceElements}
            </div>
            <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
                {isRunning ? (gameWon ? "New Game" : "Roll") : "Start Game"}
            </button>
        </main>
    )
}