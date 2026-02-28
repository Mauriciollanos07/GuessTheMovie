import { useState, useEffect } from 'react'
import MovieSelectionContainer from '../components/MovieSelectionContainer'
import MovieToGeussClues from '../components/MovieToGeussClues'
import BackToHome from '../components/BackToHome'
import SearchInput from '../components/SearchInput'
import { chooseRandomMovie, chooseWrongMovies } from '../services/chooseRandomMovie'
import { useApi } from '../contexts/ApiContext'
import PlayAgainButton from '../components/PlayAgainButton'

export default function GuessTheMovie() {
    const { searchMoviesWithCache, getMovieDetailsWithCache, searchMovieOfTheNightWithCache, getMovieOfTheNightDetailsWithCache } = useApi()
    const [movieToSearch, setMovieToSearch] = useState('')
    const [moviesFound, setMoviesFound] = useState([])
    const [movieClues, setMovieClues] = useState()
    const [movieToGuess, setMovieToGuess] = useState()
    const [wrongMovies, setWrongMovies] = useState([])
    const [apiUsed, setApiUsed] = useState("OMDB")
    const [inputDisabled, setInputDisabled] = useState(false)
    const [loading, setLoading] = useState(false)

    useEffect(() => {

        if (!movieToSearch) return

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

    useEffect(() => {
        if (moviesFound?.length > 0) {
            const randomMovie = chooseRandomMovie(moviesFound)
            setMovieToGuess(randomMovie)
            setWrongMovies(chooseWrongMovies(moviesFound, randomMovie, 4))
        }
    }, [moviesFound])

    useEffect(() => {
        if (movieToGuess) {
            setInputDisabled(true)
        }else{
            setInputDisabled(false)
        }
    }, [movieToGuess])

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

    const handlePlayAgain = () => {
        setMovieToSearch('')
        setMoviesFound([])
        setMovieClues()
        setMovieToGuess()
        setWrongMovies([])
    }

    return (
        <main className="flex flex-col p-4 font-mono text-orange-100 bg-linear-270 from-red-950 via-red-900 to-red-950 min-h-screen">
            <div className="flex justify-between items-center my-[3vh]">
                <BackToHome />
                <h1 className="bg-linear-to-r from-orange-300 via-orange-200 to-orange-300 bg-clip-text font-extrabold text-6xl text-transparent m-5">WHICH IS IT!?</h1>
                <div className="w-32"></div>
            </div>
            <fieldset>
                <legend className="text-orange-300 mb-2 font-bold text-center text-lg">SELECT API</legend>
                <div className="flex gap-4 justify-center">
                    <label className="flex items-center gap-2">
                        <input 
                            type="radio"
                            name="api"
                            value="OMDB"
                            checked={apiUsed === "OMDB"}
                            onChange={() => setApiUsed("OMDB")}
                        />
                        OMDB API
                    </label>
                    <label className="flex items-center gap-2">
                        <input 
                            type="radio"
                            name="api"
                            value="MOVIEOFTHENIGHT"
                            checked={apiUsed === "MOVIEOFTHENIGHT"}
                            onChange={() => setApiUsed("MOVIEOFTHENIGHT")}
                        />
                        MOVIEOFTHENIGHT API
                    </label>
                </div>
            </fieldset>
            
            <SearchInput
                onSubmit={handleSearch}
                placeholder="Search by word..."
                buttonText="Search"
                isDisabled={inputDisabled}
                apiType={apiUsed}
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
        </main>
    )
}
