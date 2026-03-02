import { useState, useEffect } from 'react'
import MovieSelectionContainer from '../components/MovieSelectionContainer'
import MovieToGeussClues from '../components/MovieToGeussClues'
import BackToHome from '../components/BackToHome'
import GameQueryInput from '../components/GameQueryInput'
import PlayersDisplay from '../components/PlayersDisplay'
import { chooseRandomMovie, chooseWrongMovies } from '../services/chooseRandomMovie'
import { useApi } from '../contexts/ApiContext'
import { useGame } from '../contexts/GameContext'
import PlayAgainButton from '../components/PlayAgainButton'

export default function GuessTheMovie() {
    const { searchMoviesWithCache, getMovieDetailsWithCache, searchMovieOfTheNightWithCache, getMovieOfTheNightDetailsWithCache } = useApi()
    const { gameOn, startGame, endGame, players } = useGame()
    const [movieToSearch, setMovieToSearch] = useState('') // parameter for querying the API, changes when user submits search form, triggers moviesFound useEffect
    const [moviesFound, setMoviesFound] = useState([]) // list of movies returned from API based on movieToSearch, changes when movieToSearch changes, triggers movieToGuess useEffect
    const [movieClues, setMovieClues] = useState() // details of the movieToGuess, used to display clues, changes when movieToGuess changes
    const [movieToGuess, setMovieToGuess] = useState() // the randomly selected movie from moviesFound that players have to guess, changes when moviesFound changes, triggers movieClues useEffect
    const [wrongMovies, setWrongMovies] = useState([])
    const [apiUsed, setApiUsed] = useState("OMDB")
    const [inputDisabled, setInputDisabled] = useState(false)
    const [loading, setLoading] = useState(false)
    const [queryStage, setQueryStage] = useState(false) // if players started game and are making their query
    const [guessStage, setGuessStage] = useState(false) // after all player made their query and is time to guess

    // Handle movie search when movieToSearch (A NEW QUERY) changes
    useEffect(() => {

        if (!movieToSearch) return
        // handle search based on which API is being used
        if (apiUsed === "OMDB") {
            setLoading(true)
            const params = JSON.parse(movieToSearch)
            searchMoviesWithCache(params.search, params.type)
                .then(movies => setMoviesFound(movies))
                .catch(e => {
                    console.error('Error:', e)
                    setMoviesFound([])
                })
                .finally(() => setLoading(false))
        } else if (apiUsed === "MOVIEOFTHENIGHT") {
            setLoading(true)
            const filters = JSON.parse(movieToSearch)
            searchMovieOfTheNightWithCache(filters)
                .then(movies => setMoviesFound(movies))
                .catch(e => {
                    console.error('Error:', e)
                    setMoviesFound([])
                })
                .finally(() => setLoading(false))
        }
    }, [movieToSearch])

    // Handle fetching clues when a new movieToGuess is set
    useEffect(() => {
        if (!movieToGuess?.imdbID) return

        if (apiUsed === "OMDB") {
            getMovieDetailsWithCache(movieToGuess.imdbID)
                .then(data => setMovieClues(data))
                .catch(e => {
                    console.error('Error:', e)
                    setMovieClues()
                })
        } else if (apiUsed === "MOVIEOFTHENIGHT") {
            // Temporarily using OMDB for details until MovieOfTheNight details are fixed
            getMovieDetailsWithCache(movieToGuess.imdbID)
                .then(data => setMovieClues(data))
                .catch(e => {
                    console.error('Error:', e)
                    setMovieClues()
                })
            
            // TODO: Re-enable when MovieOfTheNight details API is working
            // getMovieOfTheNightDetailsWithCache(movieToGuess.imdbID)
            //     .then(data => setMovieClues(data))
            //     .catch(e => {
            //         console.error('Error:', e)
            //         setMovieClues()
            //     })
        }
    }, [movieToGuess])

    // When moviesFound changes, randomly select one as the movieToGuess and set wrongMovies
    useEffect(() => {
        if (moviesFound?.length > 0) {
            const randomMovie = chooseRandomMovie(moviesFound)
            setMovieToGuess(randomMovie)
            setWrongMovies(chooseWrongMovies(moviesFound, randomMovie, 4))
        }
    }, [moviesFound])

    // Don't allow new searches while a movieToGuess is set (a game round is active)
    useEffect(() => {
        if (movieToGuess) {
            setInputDisabled(true)
        }else{
            setInputDisabled(false)
        }
    }, [movieToGuess])

    // handle search form submission (trigger useEffect)
    const handleSearch = (e) => {
        e.preventDefault()
        
        if (apiUsed === "OMDB") {
            const inputValue = e.target.elements.search.value.trim().toLowerCase()
            const type = e.target.elements.type?.value || 'movie'
            if (inputValue) {
                setMovieToSearch(JSON.stringify({ search: inputValue, type }))
                e.target.elements.search.value = ''
            }
        } else if (apiUsed === "MOVIEOFTHENIGHT") {
            const keyword = e.target.elements.keyword?.value.trim() || ''
            const genre = e.target.elements.genre?.value.trim() || ''
            const yearMin = parseInt(e.target.elements.yearMin?.value) || 1900
            const yearMax = parseInt(e.target.elements.yearMax?.value) || 2026
            const type = e.target.elements.type?.value || 'movie'
            
            setMovieToSearch(JSON.stringify({ keyword, genre, yearMin, yearMax, type }))
        }
    }

    // Clear all states for a new game round
    const handlePlayAgain = () => {
        setMovieToSearch('')
        setMoviesFound([])
        setMovieClues()
        setMovieToGuess()
        setWrongMovies([])
    }

    // handle end game button click: reset game and return to player setup
    const handleEndGame = () => {
        handlePlayAgain()
        endGame()
    }

    return (
        <main className="flex flex-col p-4 font-mono text-orange-100 bg-linear-270 from-red-950 via-red-900 to-red-950 min-h-screen">
            <div className="flex justify-between items-center my-[3vh]">
                <BackToHome />
                <h1 className="bg-linear-to-r from-orange-300 via-orange-200 to-orange-300 bg-clip-text font-extrabold text-6xl text-transparent m-5">WHICH IS IT!?</h1>
                <div className="w-32"></div>
            </div>
            <PlayersDisplay />
            
            {!gameOn ? (
                <button 
                    onClick={startGame}
                    className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-bold text-xl transition-colors mx-auto block my-8 cursor-pointer"
                >
                    START GAME
                </button>
            ) : (
                <>
                    <GameQueryInput
                        onSubmit={handleSearch}
                        apiUsed={apiUsed}
                        setApiUsed={setApiUsed}
                        isDisabled={inputDisabled}
                        loading={loading}
                    />
                    
                    {moviesFound?.length > 0 ? (
                        <section>
                            {movieClues && <MovieToGeussClues movieClues={movieClues} />}
                            <MovieSelectionContainer 
                                moviesFound={moviesFound} 
                                movieToGuess={movieToGuess}
                                wrongMovies={wrongMovies}
                            />
                        </section>
                    ) : (
                        <h2>No Movie Found!!</h2>
                    )}
                    <PlayAgainButton onClick={handlePlayAgain} />
                    <button 
                        onClick={handleEndGame}
                        className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-bold transition-colors mx-auto block mt-4 cursor-pointer"
                    >
                        END GAME
                    </button>
                </>
            )}
        </main>
    )
}
