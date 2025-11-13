export default function MovieToGeussClues({movieClues}) {

    const aimedClues = ['Director', 'Genre', 'Actors', 'Plot', 'Runtime', 'Language', 'Awards']
    const movieAvailable = movieClues && Object.keys(movieClues).length > 0
    const filteredClues = movieAvailable ? Object.fromEntries(
        Object.entries(movieClues).filter(([key, _]) => aimedClues.includes(key))
    ) : {}
    console.log("Filtered clues:", filteredClues)
    const randdomClueKey = movieAvailable ? aimedClues[Math.floor(Math.random() * aimedClues.length)] : null
    const randomClueValue = movieAvailable ? filteredClues[randdomClueKey] : null
    
    if (!movieAvailable) {
        return <div>No clues available</div>
    }

    return (
        <div>
            <h3>Clues for the movie to guess:</h3>
            <h5>{randdomClueKey}: {randomClueValue}</h5>
        </div>
    )
}