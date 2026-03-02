import { createContext, useContext, useState, useRef } from 'react'
import { DEFAULT_PLAYER_NAME, CORRECT_ANSWER_POINTS, MAX_PLAYERS } from '../constants/game'

const GameContext = createContext()

export function GameProvider({ children }) {
    const playerIdCounter = useRef(1)
    const [players, setPlayers] = useState([{ id: 0, name: DEFAULT_PLAYER_NAME, score: 0 }])
    const [gameOn, setGameOn] = useState(false)

    const createPlayer = (name) => {
        if (players.length >= MAX_PLAYERS) return null // Max players limit
        const newPlayer = { id: playerIdCounter.current++, name, score: 0 }
        setPlayers(prev => [...prev, newPlayer])
        return newPlayer
    }

    const updatePlayerName = (id, newName) => {
        setPlayers(prev => prev.map(p => p.id === id ? { ...p, name: newName } : p))
    }

    const removePlayer = (id) => {
        if (players.length <= 1) return // Prevent removing the last player
        setPlayers(prev => prev.filter(p => p.id !== id))
    }

    const updateScore = (id, points = CORRECT_ANSWER_POINTS) => {
        setPlayers(prev => prev.map(p => p.id === id ? { ...p, score: p.score + points } : p))
    }

    const resetAllScores = () => {
        setPlayers(prev => prev.map(p => ({ ...p, score: 0 })))
    }

    const startGame = () => setGameOn(true)
    const endGame = () => {
        setGameOn(false)
        resetAllScores()
    }

    return (
        <GameContext.Provider value={{ players, createPlayer, updatePlayerName, removePlayer, updateScore, resetAllScores, gameOn, startGame, endGame }}>
            {children}
        </GameContext.Provider>
    )
}

export function useGame() {
    const context = useContext(GameContext)
    if (!context) throw new Error('useGame must be used within GameProvider')
    return context
}
