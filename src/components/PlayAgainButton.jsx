export default function PlayAgainButton({ onClick }) {
    return (
        <button 
            className="bg-red-950 text-orange-300 border-orange-300 border-2 p-4 text-center text-2xl hover:bg-orange-300 hover:text-orange-800 cursor-pointer my-[5vh] rounded-lg justify-center block mx-auto transition-colors"
            onClick={onClick}
        >
            Play Again
        </button>
    )
}
