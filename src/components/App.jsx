import { useState, useEffect, useCallback  } from "react"
import MovieSelectedComponent from "./MovieSelectedComponent"

export default function App(){
    const API_BASE_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&`

    const [movieToSearch, setMovieToSearch] = useState('')
    const [movieSelected, setMovieSelected] = useState()
    const [moviesFound, setMoviesFound] = useState([])
    const [movieClues, setMovieClues] = useState()
    const [searchCache, setSearchCache] = useState({})
    const [detailsCache, setDetailsCache] = useState({})

    const handleSelectionChange = ((e) => {
        const separateIndex = e.target.value.split('index-')
        const indexNum = Number(separateIndex[separateIndex.length - 1])
        setMovieSelected(moviesFound[indexNum])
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
        fetch(`${API_BASE_URL}s=${movieToSearch}`)
            .then(response => {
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
        if (!movieSelected?.imdbID) return

        const imdbID = movieSelected.imdbID

        if (detailsCache[imdbID]) {
            console.log("Usando cache de detalles:", imdbID)
            return;
        }

        console.log(`fetching detailed movie info for ${movieSelected.Title}`)
        fetch(`${API_BASE_URL}i=${imdbID}`)
            .then(response => {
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

    }, [movieSelected])

    return (
    <main>
        <h1>Movie Search App</h1>
        <form
            onSubmit={(e) => {
            e.preventDefault()
            const inputValue = e.target.elements.search.value.trim().toLowerCase()
            if (inputValue) setMovieToSearch(inputValue)
            }}
        >
            <input name="search" placeholder="Buscar película..." />
            <button type="submit">Buscar</button>
        </form>
        <hr></hr>
        {moviesFound && moviesFound.length > 0 ? (
            <section>
                <select defaultValue={"1"} onChange={handleSelectionChange}>
                    <option disabled value="1"> -- select an option -- </option>
                {moviesFound.map((m, i)=>(                    
                    <option key = {`${m.Title}-${m.Year}-${i + 1}`} value={`${m.Title} - ${m.Year} index-${i + 1}`}>{`${m.Title} - ${m.Year}`}</option>
                ))}
                </select>
                {movieSelected &&
                    <MovieSelectedComponent movieSelected={movieSelected}></MovieSelectedComponent>
                }
            </section>
        ) : (<h2>No Movie Found!!</h2>)
        }
    </main>)
}