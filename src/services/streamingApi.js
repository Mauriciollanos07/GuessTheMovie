import * as streamingAvailability from "streaming-availability"

const RAPID_API_KEY = import.meta.env.VITE_RAPID_API_KEY
const client = new streamingAvailability.Client(new streamingAvailability.Configuration({
    apiKey: RAPID_API_KEY
}))

    export async function getShowById(imdbId) {
        const data = await client.showsApi.getShow({ id: imdbId })

    console.log("Data received from getShowById:", data)
    return data
}

export async function searchShows(title, country = "us") {
    const data = await client.showsApi.searchShowsByTitle({
        title: title,
        country: country
    })
    console.log("Data received from searchShows:", data)
    return data
}

export async function getShowByFilters({ type = "movie", genre = "", country = "us", keyword = "", yearMin = 1900, yearMax = 2026, orderBy = "popularity_alltime" }) {
    const params = new URLSearchParams({
        country,
        show_type: type,
        year_min: yearMin,
        year_max: yearMax,
        order_by: orderBy,
        genres_relation: 'or'
    })

    if (keyword) params.append('keyword', keyword)
    if (genre) {
        console.log("Processing genres:", genre)
        const curatedGenres = genre.replace(/[ .-]/g, '')
        console.log("Curated genres:", curatedGenres)
        params.append('genre', curatedGenres)
    }

    const url = `https://streaming-availability.p.rapidapi.com/shows/search/filters?${params.toString()}`
    console.log("Fetching URL:", url)

    const response = await fetch(url, {
        headers: {
            'X-RapidAPI-Key': RAPID_API_KEY,
            'X-RapidAPI-Host': 'streaming-availability.p.rapidapi.com'
        }
    })

    if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
    }

    const data = await response.json()
    console.log("API response:", data)
    return data.shows || data
}
