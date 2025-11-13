import { useState, useEffect, useCallback  } from "react"
import MovieSelectedComponent from "./MovieSelectedComponent"
import MoviesFoundSelectComponent from "./MoviesFoundSelectComponent"
import MovieToGeussClues from "./MovieToGeussClues"
import chooseRandomMovie from "../services/chooseRandomMovie"

export default function App(){
    const API_BASE_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&`

    const [movieToSearch, setMovieToSearch] = useState('')
    const [movieSelected, setMovieSelected] = useState()
    const [moviesFound, setMoviesFound] = useState([])
    const [movieClues, setMovieClues] = useState()
    const [movieToGuess, setMovieToGuess] = useState()
    const [selectValue, setSelectValue] = useState("0")
    const [searchCache, setSearchCache] = useState({})
    const [detailsCache, setDetailsCache] = useState({})

    const handleSelectionChange = ((e) => {
        const value = e.target.value
        setSelectValue(value)
        const separateIndex = value.split('index-')
        const indexNum = Number(separateIndex[separateIndex.length - 1])
        setMovieSelected(moviesFound[indexNum - 1])
        console.log("Movie selected changed to:", moviesFound[indexNum - 1])
    })

    useEffect(() => {
        if (!movieToSearch) return;

        setMovieSelected()

        if (searchCache[movieToSearch]) {
        console.log("Usando cache para:", movieToSearch);
        setMoviesFound(searchCache[movieToSearch]);
        //setMovieSelected(searchCache[movieToSearch][0]);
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
                    //setMovieSelected(movies[0])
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
            setSelectValue("0")
            console.log("Movie to guess set to:", randomMovie)
        }
    }, [moviesFound])

    return (
    <main>
        <h1>Movie Search App</h1>
        <form
            name="movie-search-form"
            id="movie-search-form-id"
            onSubmit={(e) => {
            e.preventDefault()
            const inputValue = e.target.elements.search.value.trim().toLowerCase()
            if (inputValue) setMovieToSearch(inputValue)
            }}
        >
            <input id="search-input" name="search" placeholder="Buscar película..." />
            <button id="search-by-word-button" type="submit">Buscar</button>
        </form>
        <hr></hr>
        {moviesFound && moviesFound.length > 0 ? (
            <section>
                {movieClues &&
                    <MovieToGeussClues movieClues={movieClues}></MovieToGeussClues>
                }
                <MoviesFoundSelectComponent moviesFound={moviesFound} handleSelectionChange={handleSelectionChange} selectedValue={selectValue}></MoviesFoundSelectComponent>
                <hr></hr>
                {movieSelected &&
                    <MovieSelectedComponent movieSelected={movieSelected}></MovieSelectedComponent>
                }
                {movieSelected === undefined &&
                    <p>Please select a movie from the dropdown</p>
                }
                {movieSelected?.imdbID === movieToGuess?.imdbID ? (
                        <h2>Congratulations! You guessed the movie!</h2>
                    ) : (
                        <h2>Try to guess the selected movie!</h2>
                    )
                }
            </section>
        ) : (<h2>No Movie Found!!</h2>)
        }
    </main>)
}