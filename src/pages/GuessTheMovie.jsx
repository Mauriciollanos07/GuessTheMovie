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
    const { gameOn, startGame, endGame, players, updateScore } = useGame()
    const [movieToSearch, setMovieToSearch] = useState('')
    const [apiUsed, setApiUsed] = useState("OMDB")
    const [loading, setLoading] = useState(false)
    const [queryStack, setQueryStack] = useState([])
    const [currentGuessIndex, setCurrentGuessIndex] = useState(0)
    const [queryProblem, setQueryProblem] = useState(false)

    // Unified query processing: search → movies → details → add to queryStack
    useEffect(() => {
        if (!movieToSearch) return

        const processQuery = async () => {
            setLoading(true)
            setQueryProblem(false)

            try {
                const queryParams = JSON.parse(movieToSearch)
                let movies

                // Step 1: Search for movies
                if (apiUsed === "OMDB") {
                    movies = await searchMoviesWithCache(queryParams.search, queryParams.type)
                } else {
                    movies = await searchMovieOfTheNightWithCache(queryParams)
                }

                if (!movies?.length) {
                    setQueryProblem(true)
                    return
                }

                // Step 2: Select random movie and wrong options
                const movieToGuess = chooseRandomMovie(movies)
                const wrongMovies = chooseWrongMovies(movies, movieToGuess, 4)

                // Step 3: Fetch movie details
                const clues = await getMovieDetailsWithCache(movieToGuess.imdbID)

                // Step 4: Build query object and add to stack
                const queryObject = {
                    found: movies,
                    toGuess: movieToGuess,
                    wrong: wrongMovies,
                    clues,
                    queryInfo: queryParams,
                    playerId: players[queryStack.length]?.id
                }
                console.log("Query processed successfully:", queryObject)

                setQueryStack(prev => [...prev, queryObject])
                setMovieToSearch('') // Reset for next query
            } catch (error) {
                console.error('Query processing error:', error)
                setQueryProblem(true)
            } finally {
                setLoading(false)
            }
        }

        processQuery()
    }, [movieToSearch])

    // Shuffle queryStack when all players have queried
    useEffect(() => {
        if (queryStack.length === players.length && queryStack.length > 0) {
            setQueryStack(prev => [...prev].sort(() => Math.random() - 0.5))
        }
    }, [queryStack.length, players.length])

    const handleSearch = (e) => {
        e.preventDefault()
        if (loading) return
        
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

    // handle continue button (in guess stage) click: move to next guess or end game if all guesses done
    const handleNextTurn = (isCorrect) => {
        console.log(`Current index is: ${currentGuessIndex}, total queries: ${queryStack.length}, isCorrect: ${isCorrect}, players lenght is: ${players.length}`)
        if (isCorrect) {
            // TODO: Update score for current player
            const currentPlayerId = players[currentGuessIndex]?.id
            if (currentPlayerId !== undefined) {
                updateScore(currentPlayerId)
            }
        }else{
            // TODO: Handle wrong guess
        }
        setCurrentGuessIndex(prev => prev + 1)
    }

    const handlePlayAgain = () => {
        setMovieToSearch('')
        setQueryStack([])
        setCurrentGuessIndex(0)
        setQueryProblem(false)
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
                <h1 className="bg-linear-to-r from-orange-300 via-orange-200 to-orange-300 bg-clip-text font-extrabold text-6xl text-transparent m-5">MAKE YOUR GUESS!</h1>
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
            ) : queryStack.length < players.length ? (
                <div>
                    <h2 className="text-4xl text-center mb-4 uppercase">{players[queryStack.length].name}, make your query!</h2>
                    <GameQueryInput
                        onSubmit={handleSearch}
                        apiUsed={apiUsed}
                        setApiUsed={setApiUsed}
                        isDisabled={loading}
                        loading={loading}
                    />
                    {queryProblem && (
                        <p className="text-red-500 text-center mt-4 text-xl font-bold">Problem with query. Try again!</p>
                    )}
                </div>
            ) : currentGuessIndex < queryStack.length ? (
                <div>
                    <h2 className="text-4xl text-center mb-4">{players[currentGuessIndex].name}, guess the movie!</h2>
                    <MovieToGeussClues movieClues={queryStack[currentGuessIndex].clues} />
                    <MovieSelectionContainer 
                        moviesFound={queryStack[currentGuessIndex].found} 
                        movieToGuess={queryStack[currentGuessIndex].toGuess}
                        wrongMovies={queryStack[currentGuessIndex].wrong}
                        onNextTurn={handleNextTurn}
                    />
                </div>
            ) : (
                <div>
                    <h2 className="text-4xl text-center text-green-400 mb-4">Game Over!</h2>
                    <PlayAgainButton onClick={handlePlayAgain} />
                </div>
            )}
            {gameOn && (
                <button 
                    onClick={handleEndGame}
                    className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-bold transition-colors mx-auto block mt-4 cursor-pointer"
                >
                    END GAME
                </button>
            )} 
            <p className='text-center font-[oswald] text-xl md:text-3xl tracking-wide uppercase my-[3vh]'>
                Each player makes a query that will build the questions. Use OMDB to query by word in the title, or MOVIEOFTHENIGHT to filter by the different parameters shown, you can leave keyword and genre empty. Afterwards, each player will get one question based on their query or a query by an opponent, try to guess the movie!
            </p>
        </main>
    )
}
