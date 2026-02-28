const API_BASE_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&`

export async function searchMovies(searchTerm, type='movie') {
    const response = await fetch(`${API_BASE_URL}s=${searchTerm}&type=${type}`)

    if (!response.ok) {
        throw new Error('Error fetching movies')
    }
    
    const data = await response.json()
    
    if (data.Response !== 'True') {
        throw new Error('No movies found')
    }
    
    return data.Search
}

export async function getMovieDetails(imdbID) {
    const response = await fetch(`${API_BASE_URL}i=${imdbID}`)
    
    if (!response.ok) {
        throw new Error('Error fetching movie details')
    }
    
    const data = await response.json()
    
    if (!data) {
        throw new Error('Movie not found by imdbID')
    }
    
    return data
}
