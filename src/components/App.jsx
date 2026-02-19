import { useState, useEffect } from "react"
import MovieSelectionContainer from "./MovieSelectionContainer"
import MovieToGeussClues from "./MovieToGeussClues"
import chooseRandomMovie from "../services/chooseRandomMovie"

export default function App(){
    const API_BASE_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&`

    const [movieToSearch, setMovieToSearch] = useState('')
    const [moviesFound, setMoviesFound] = useState([])
    const [movieClues, setMovieClues] = useState()
    const [movieToGuess, setMovieToGuess] = useState()
    const [searchCache, setSearchCache] = useState({})
    const [detailsCache, setDetailsCache] = useState({})

    useEffect(() => {
        if (!movieToSearch) return;

        if (searchCache[movieToSearch]) {
        console.log("Usando cache para:", movieToSearch);
        setMoviesFound(searchCache[movieToSearch]);

        return;
        }

        console.log("fetching movie or keyword")
        fetch(`${API_BASE_URL}s=${movieToSearch}&type=movie`)
            .then(response => {
                console.log("calling API for movie search with term:", movieToSearch)
                if(!response.ok){
                    throw new Error('Error fetching Movie')
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                if(data.Response === 'True'){
                    const movies = data.Search
                    setMoviesFound(movies)
                    console.log(movies)

                    setSearchCache(prev => ({
                        ...prev,
                        [movieToSearch]: data.Search
                    }))
                }else{
                    setMoviesFound([])
                    throw new Error('No movies found')
                }
            })
            .catch((e)=>{
                console.error('Error:', e)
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
        fetch(`${API_BASE_URL}i=${imdbID}`)
            .then(response => {
                console.log("calling API for movie details with imdbID:", imdbID)
                console.log(response)
                if(!response.ok){
                    throw new Error('Error fetching Movie')
                }
                return response.json()
            })
            .then(data => {
                if(!data){
                    setMovieClues()
                    throw new Error('Movie not found by imdbID')
                }else{
                    setMovieClues(data)
                    setDetailsCache(prev => ({
                        ...prev,
                        [imdbID]: data
                    }))
                    console.log(data)
                }
            })
            .catch((e)=>{
                console.error('Error:', e)
            })

    }, [movieToGuess])

    useEffect(() => {
        if (moviesFound && moviesFound.length > 0) {
            const randomMovie = chooseRandomMovie(moviesFound)
            setMovieToGuess(randomMovie)
            console.log("Movie to guess set to:", randomMovie)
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
                />
            </section>
        ) : (<h2>No Movie Found!!</h2>)
        }
    </main>)
}