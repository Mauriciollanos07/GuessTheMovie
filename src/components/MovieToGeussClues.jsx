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
        return <div>No clues available</div>
    }

    return (
        <div>
            <h2>Clues for the movie to guess:</h2>
            <h3>{clueDisplayKey}: {clueToshow}</h3>
            <button onClick={() => tryOtherClue()}>Get New Clue</button>
        </div>
    )
}