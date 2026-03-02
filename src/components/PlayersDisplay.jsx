import { useGame } from '../contexts/GameContext'

export default function PlayersDisplay() {
    const { players, removePlayer, updatePlayerName, createPlayer, gameOn } = useGame()

    return (
        <div className='inline-block bg-black/30 p-4 rounded-lg shadow-md w-[80vw] mx-auto my-8 border-8 border-orange-300 border-dotted py-[4vh] px-[4vw]'>
            <h2 className='text-2xl font-bold mb-4'>Players</h2>
            <ul>
                {players.map(player => (
                    <li key={player.id} className='flex justify-between items-center mb-2'>
                        <span>{player.name}: {player.score}</span>
                        {!gameOn && (
                            <div className='flex gap-2'>
                                <button onClick={() => removePlayer(player.id)} className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 cursor-pointer'>Remove</button>
                                <button onClick={() => {
                                    const newName = prompt("Enter new name:", player.name)
                                    if (newName) updatePlayerName(player.id, newName)
                                }} className='bg-blue-500 text-white px-2 py-1 rounded ml-2 hover:bg-blue-600 cursor-pointer'>Edit Name</button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
            {!gameOn && (
                <button onClick={() => {
                    const name = prompt("Enter player name:")
                    if (name) createPlayer(name)
                }} className='bg-green-500 text-white px-4 py-2 rounded mt-4 hover:bg-green-600 cursor-pointer'>Add Player</button>
            )}
        </div>
    )
}
