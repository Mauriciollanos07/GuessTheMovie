import { createContext, useContext, useState } from 'react'
import { searchMovies, getMovieDetails } from '../services/movieApi'
import { getShowById, searchShows, getShowByFilters } from '../services/streamingApi'
import { normalizeOMDBMovie, normalizeOMDBDetails, normalizeMovieOfTheNightShow, normalizeMovieOfTheNightDetails } from '../services/apiAdapters'

const ApiContext = createContext()

export function ApiProvider({ children }) {
    const [searchCache, setSearchCache] = useState({})
    const [detailsCache, setDetailsCache] = useState({})
    const [streamingCache, setStreamingCache] = useState({})

    const searchMoviesWithCache = async (searchTerm, type) => {
        if (searchCache[searchTerm]) {
            console.log("Using cache for:", searchTerm)
            return searchCache[searchTerm]
        }

        console.log("Fetching movies for:", searchTerm)
        const movies = await searchMovies(searchTerm, type)
        const normalized = movies.map(normalizeOMDBMovie)
        setSearchCache(prev => ({ ...prev, [searchTerm]: normalized }))
        return normalized
    }

    const getMovieDetailsWithCache = async (imdbID) => {
        if (detailsCache[imdbID]) {
            console.log("Using cache for details:", imdbID)
            return detailsCache[imdbID]
        }

        console.log("Fetching details for:", imdbID)
        const details = await getMovieDetails(imdbID)
        const normalized = normalizeOMDBDetails(details)
        setDetailsCache(prev => ({ ...prev, [imdbID]: normalized }))
        return normalized
    }

    const searchMovieOfTheNightWithCache = async (filters) => {
        const cacheKey = JSON.stringify(filters)
        if (searchCache[cacheKey]) {
            console.log("Using cache for MovieOfTheNight:", filters)
            return searchCache[cacheKey]
        }

        console.log("Fetching MovieOfTheNight for:", filters)
        const shows = await getShowByFilters(filters)
        const normalized = shows.map(normalizeMovieOfTheNightShow)
        setSearchCache(prev => ({ ...prev, [cacheKey]: normalized }))
        return normalized
    }

    const getMovieOfTheNightDetailsWithCache = async (imdbID) => {
        if (detailsCache[imdbID]) {
            console.log("Using cache for MovieOfTheNight details:", imdbID)
            return detailsCache[imdbID]
        }

        console.log("Fetching MovieOfTheNight details for:", imdbID)
        const show = await getShowById(imdbID)
        const normalized = normalizeMovieOfTheNightDetails(show)
        setDetailsCache(prev => ({ ...prev, [imdbID]: normalized }))
        return normalized
    }

    const searchShowsWithCache = async (title, country = "us") => {
        const cacheKey = `${title}-${country}`
        if (streamingCache[cacheKey]) {
            console.log("Using cache for streaming:", title)
            return streamingCache[cacheKey]
        }

        console.log("Fetching streaming info for:", title)
        const shows = await searchShows(title, country)
        setStreamingCache(prev => ({ ...prev, [cacheKey]: shows }))
        return shows
    }

    const getShowByIdWithCache = async (imdbId) => {
        if (streamingCache[imdbId]) {
            console.log("Using cache for show:", imdbId)
            return streamingCache[imdbId]
        }

        console.log("Fetching show details for:", imdbId)
        const show = await getShowById(imdbId)
        setStreamingCache(prev => ({ ...prev, [imdbId]: show }))
        return show
    }

    const getShowByFiltersWithCache = async (filters) => {
        const cacheKey = JSON.stringify(filters)
        if (streamingCache[cacheKey]) {
            console.log("Using cache for show filters:", cacheKey)
            return streamingCache[cacheKey]
        }

        console.log("Fetching shows with filters:", filters)
        const shows = await getShowByFilters(filters)
        setStreamingCache(prev => ({ ...prev, [cacheKey]: shows }))
        return shows
    }

    return (
        <ApiContext.Provider value={{ 
            searchMoviesWithCache, 
            getMovieDetailsWithCache,
            searchMovieOfTheNightWithCache,
            getMovieOfTheNightDetailsWithCache,
            searchShowsWithCache,
            getShowByIdWithCache,
            getShowByFiltersWithCache
        }}>
            {children}
        </ApiContext.Provider>
    )
}

export function useApi() {
    const context = useContext(ApiContext)
    if (!context) throw new Error('useApi must be used within ApiProvider')
    return context
}
