import { useState, useEffect } from "react"
import MovieSelectionContainer from "./MovieSelectionContainer"
import MovieToGeussClues from "./MovieToGeussClues"
import { chooseRandomMovie, chooseWrongMovies } from "../services/chooseRandomMovie"
import { searchMovies, getMovieDetails } from "../services/movieApi"

export default function App(){
    const [movieToSearch, setMovieToSearch] = useState('')
    const [moviesFound, setMoviesFound] = useState([])
    const [movieClues, setMovieClues] = useState()
    const [movieToGuess, setMovieToGuess] = useState()
    const [searchCache, setSearchCache] = useState({})
    const [detailsCache, setDetailsCache] = useState({})
    const [wrongMovies, setWrongMovies] = useState([])

    useEffect(() => {
        console.log("movieToSearch changed to:", movieToSearch)
        if (!movieToSearch) return;

        if (searchCache[movieToSearch]) {
            console.log("Usando cache para:", movieToSearch);
            setMoviesFound(searchCache[movieToSearch]);
            return;
        }

        console.log("fetching movie or keyword")
        searchMovies(movieToSearch)
            .then(movies => {
                console.log("calling API for movie search with term:", movieToSearch)
                setMoviesFound(movies)
                console.log(movies)
                setSearchCache(prev => ({
                    ...prev,
                    [movieToSearch]: movies
                }))
            })
            .catch((e) => {
                console.error('Error:', e)
                setMoviesFound([])
            })
    }, [movieToSearch])

    useEffect(() => {
        if (!movieToGuess?.imdbID) return

        const imdbID = movieToGuess.imdbID

        if (detailsCache[imdbID]) {
            console.log("Usando cache de detalles:", imdbID)
            return;
        }

        console.log(`fetching detailed movie info for ${movieToGuess.Title}`)
        getMovieDetails(imdbID)
            .then(data => {
                console.log("calling API for movie details with imdbID:", imdbID)
                setMovieClues(data)
                setDetailsCache(prev => ({
                    ...prev,
                    [imdbID]: data
                }))
                console.log(data)
            })
            .catch((e) => {
                console.error('Error:', e)
                setMovieClues()
            })

    }, [movieToGuess])

    useEffect(() => {
        if (moviesFound && moviesFound.length > 0) {
            const randomMovie = chooseRandomMovie(moviesFound)
            setMovieToGuess(randomMovie)
            console.log("Movie to guess set to:", randomMovie)
            setWrongMovies(chooseWrongMovies(moviesFound, randomMovie, 4))
            console.log("Wrong movies set to:", wrongMovies)
        }
    }, [moviesFound])

    return (
    <main className="flex flex-col p-4 font-mono text-orange-100 bg-linear-270 from-red-950 via-red-900 to-red-950 min-h-screen">
        <h1 className="text-orange-100 text-7xl text-center">Movie Search App</h1>
        <form
            className="flex items-center justify-center gap-2 my-4 bg-orange-100 p-4 rounded-lg"
            name="movie-search-form"
            id="movie-search-form-id"
            onSubmit={(e) => {
            e.preventDefault()
            const inputValue = e.target.elements.search.value.trim().toLowerCase()
            if (inputValue) setMovieToSearch(inputValue)
            }}
        >
            <input className="bg-red-200 text-red-900 p-1" 
                    id="search-input" name="search" placeholder="Buscar película..." />
            <button className="bg-orange-800 text-orange-300 border-orange-300 border-2 p-1.5
                                hover:bg-orange-300 hover:text-orange-800 cursor-pointer"
                    id="search-by-word-button" 
                    type="submit">
                        Buscar
            </button>
        </form>
        <hr></hr>
        {moviesFound && moviesFound.length > 0 ? (
            <section>
                {movieClues &&
                    <MovieToGeussClues movieClues={movieClues} />
                }
                <MovieSelectionContainer 
                    moviesFound={moviesFound} 
                    movieToGuess={movieToGuess}
                    wrongMovies={wrongMovies}
                />
            </section>
        ) : (<h2>No Movie Found!!</h2>)
        }
    </main>)
}