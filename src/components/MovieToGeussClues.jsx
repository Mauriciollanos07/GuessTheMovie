import { useState, useEffect } from "react"

export default function MovieToGeussClues({movieClues}) {

    const [clueDisplayKey, setClueDisplayKey] = useState(null)
    const [clueToshow, setClueToshow] = useState('')

    // Display a clue when component mounts or movieClues change
    useEffect(() => {
        tryOtherClue()
    }, [movieClues])

    const movieAvailable = movieClues && Object.keys(movieClues).length > 0

    const tryOtherClue = () => {
        const aimedClues = ['Director', 'Genre', 'Actors', 'Plot', 'Runtime', 'Language', 'Awards', 'Rated', 'BoxOffice', 'Ratings']
        const movieAvailable = movieClues && Object.keys(movieClues).length > 0
        const filteredClues = movieAvailable ? Object.fromEntries(
            Object.entries(movieClues).filter(([key, _]) => aimedClues.includes(key))
        ) : {}
        console.log("Filtered clues:", filteredClues)
        const randomClueKey = movieAvailable ? aimedClues[Math.floor(Math.random() * aimedClues.length)] : null
        const randomClueValue = movieAvailable ? filteredClues[randomClueKey] : null
        let shuffledClue = ''
    
        // If clue is plot, shuffle the words
        if (randomClueKey === 'Plot' && randomClueValue) {
            const words = randomClueValue.split(' ')
            for (let i = words.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [words[i], words[j]] = [words[j], words[i]]
            }
            // Update the randomClueValue with shuffled words
            shuffledClue = words.join(' ')
        }

        // Extract IMBD score if ratings is in randomClueKey
        if (randomClueKey === 'Ratings' && Array.isArray(randomClueValue)) {
            const imdbRatingObj = randomClueValue.find(rating => rating.Source === 'Internet Movie Database')
            if (imdbRatingObj) {
                setClueDisplayKey('IMDB Rating')
                setClueToshow(imdbRatingObj.Value)
                return
            }
        }

        const clueToshow = randomClueKey === 'Plot' ? shuffledClue : randomClueValue
        setClueDisplayKey(randomClueKey)
        setClueToshow(clueToshow) // Reset to get a new clue
    }

    if (!movieAvailable) {
        return (
            <div className="flex items-center justify-center p-8 bg-gray-100 rounded-lg">
                <p className="text-gray-600 text-lg">No clues available</p>
            </div>
        )
    }

    return (
        <div className="w-[95vw] mx-auto md:max-w-[80vw] bg-orange-100/80 rounded-xl shadow-lg p-10 space-y-4 m-3.5 border-t-8 border-b-8 border-orange-100/80 border-dashed">
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
                Clues for the movie to guess:
            </h2>
            
            <div className="bg-blue-50 border-t-[2vh] md:border-t-0 md:border-l-[2vw] border-red-600 p-4 rounded font-extrabold">
                <h3 className="text-lg font-semibold text-orange-600 mb-2">
                    {clueDisplayKey}
                </h3>
                <p className="text-gray-700 leading-relaxed font-bold">
                    {clueToshow}
                </p>
            </div>
            
            <button 
                onClick={() => tryOtherClue()}
                className="w-full bg-orange-800 hover:bg-red-700 text-white font-medium py-2 px-4 
                            rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2
                            focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
            >
                Get New Clue
            </button>
        </div>
    )
}