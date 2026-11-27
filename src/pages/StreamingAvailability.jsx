import { useState, useEffect } from 'react'
import { useApi } from '../contexts/ApiContext'
import BackToHome from '../components/BackToHome'
import SearchInput from '../components/SearchInput'
import ShowCard from '../components/ShowCard'
import MoviesOptionsButtons from "../components/MoviesOptionsButtons"
import { SUPPORTED_COUNTRIES } from '../constants/countries'

export default function StreamingAvailability() {
    const { searchMoviesWithCache, getMovieOfTheNightDetailsWithCache } = useApi()
    const [searchTerm, setSearchTerm] = useState('')
    const [shows, setShows] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [selected, setSelected] = useState(null)
    const [country, setCountry] = useState('us')

    const handleSearch = async (e) => {
        e.preventDefault()
        if (!searchTerm.trim()) return

        setLoading(true)
        setError(null)
        try {
            const type = e.target.elements.type?.value || 'movie'
            const results = await searchMoviesWithCache(searchTerm, type)
            setShows(results)
        } catch (err) {
            console.error('Error fetching streaming data:', err)
            setError('Failed to fetch streaming information')
            setShows([])
        } finally {
            setLoading(false)
        }
    }

    const handleSelection = (imdbId) => {
        const selectedElement = shows.find(show => show.imdbID === imdbId)
        setSelected(selectedElement)
    }

    useEffect(() => {
        if (!selected) return

        getMovieOfTheNightDetailsWithCache(selected.imdbID)
            .then(data => setSelected(data))
            .catch(e => {
                console.error('Error fetching show details:', e)
                setError('Failed to fetch show details')
            })
    }, [selected?.imdbID])

    return (
        <main className="flex flex-col p-4 font-mono text-orange-100 bg-linear-270 from-red-950 via-red-900 to-red-950 min-h-screen">
            <div className="flex justify-between items-center mb-4">
                <BackToHome />
                <h1 className="bg-linear-to-r from-orange-300 via-orange-200 to-orange-300 bg-clip-text font-extrabold text-6xl text-transparent m-5">WHERE IS IT ON?</h1>
                <div className="w-32"></div>
            </div>

            <div className="flex justify-end mb-2">
                <select
                    className="bg-orange-100/20 text-orange-100 p-1 rounded"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                >
                    {Object.entries(SUPPORTED_COUNTRIES).map(([name, code]) => (
                        <option key={code} value={code} className="text-red-900 bg-orange-100">{name}</option>
                    ))}
                </select>
            </div>

            <SearchInput
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onSubmit={handleSearch}
                placeholder="Search for a movie or show..."
                buttonText="Search"
                loading={loading}
            />

            <hr className="mb-4" />

            {error && (
                <div className="bg-red-800 text-red-100 p-4 rounded-lg mb-4">
                    {error}
                </div>
            )}

            {selected && (
                <div className="my-6 justify-center flex">
                    <ShowCard show={selected} country={country} />
                </div>
            )}

            {shows.length > 0 && (
                <div>
                    <MoviesOptionsButtons allMoviesToSelect={shows} handleOptionClick={handleSelection} />
                </div>
            )}

            {!loading && shows.length === 0 && searchTerm && (
                <p className="text-center text-xl">No results found</p>
            )}
        </main>
    )
}
