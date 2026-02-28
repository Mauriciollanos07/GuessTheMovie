import { createContext, useContext, useState } from 'react'

const GameContext = createContext()

export function GameProvider({ children }) {
    const [score, setScore] = useState(0)

    const incrementScore = () => setScore(prev => prev + 1)
    const resetScore = () => setScore(0)

    return (
        <GameContext.Provider value={{ score, incrementScore, resetScore }}>
            {children}
        </GameContext.Provider>
    )
}

export function useGame() {
    const context = useContext(GameContext)
    if (!context) throw new Error('useGame must be used within GameProvider')
    return context
}
