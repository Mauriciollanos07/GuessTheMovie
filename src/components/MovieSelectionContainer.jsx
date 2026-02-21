import { useState, useEffect } from "react"
import MovieSelectedComponent from "./MovieSelectedComponent"
//import MoviesFoundSelectComponent from "./MoviesFoundSelectComponent"
import MoviesOptionsButtons from "./MoviesOptionsButtons"

export default function MovieSelectionContainer({ moviesFound, movieToGuess, wrongMovies }) {
    const [movieSelected, setMovieSelected] = useState()
    const [selectValue, setSelectValue] = useState("0")
    const allMoviesToSelect = movieToGuess ? [movieToGuess, ...wrongMovies] : wrongMovies

    // Handle selection change from dropdown
    const handleSelectionChange = (e) => {
        const value = e.target.value
        setSelectValue(value)
        const separateIndex = value.split('index-')
        const indexNum = Number(separateIndex[separateIndex.length - 1])
        setMovieSelected(allMoviesToSelect[indexNum - 1])
        console.log("Movie selected changed to:", allMoviesToSelect[indexNum - 1])
    }

    const handleOptionClick = (movieImdbId) => {
        const selectedMovie = allMoviesToSelect.find(movie => movie.imdbID === movieImdbId)
        setMovieSelected(selectedMovie)
        console.log("Movie selected changed to:", selectedMovie)
    }

    // clear selection if moviesFound changes
    useEffect(() => {
        setMovieSelected(undefined)
        setSelectValue("0")
    }, [moviesFound])

    return (
        <div className="flex flex-col gap-4 mb-8">
            {movieSelected === undefined && (
                <h2 className="text-center font-bold text-xl m-4">Please select a movie from the options below</h2>
            )}
            <hr />
            <section className="flex flex-wrap gap-4 align-items-center justify-center m-4">
                <MoviesOptionsButtons allMoviesToSelect={allMoviesToSelect} handleOptionClick={handleOptionClick} />
            </section>

            {!movieSelected ? (
                <h2 className="text-4xl text-center">Try to guess the selected movie!</h2>
            ) : movieSelected.imdbID === movieToGuess.imdbID ? (
                <div>
                    <h2 className="text-4xl text-center text-green-600">Congratulations! You guessed the movie!</h2>
                    <MovieSelectedComponent movieSelected={movieSelected} />
                </div>
            ) : (
                <div>
                    <h2 className="text-4xl text-center text-red-600">Wrong guess! Try again!</h2>
                    <MovieSelectedComponent movieSelected={movieSelected} />
                </div>
            )}
        </div>
    )
}