import { useState, useEffect, use } from "react"
import MovieSelectedComponent from "./MovieSelectedComponent"
//import MoviesFoundSelectComponent from "./MoviesFoundSelectComponent"
import MoviesOptionsButtons from "./MoviesOptionsButtons"

export default function MovieSelectionContainer({ moviesFound, movieToGuess, wrongMovies }) {
    const [movieSelected, setMovieSelected] = useState()
    const [selectValue, setSelectValue] = useState("0")
    const allMoviesToSelect = movieToGuess ? [movieToGuess, ...wrongMovies] : wrongMovies
    shuffleArray(allMoviesToSelect)

    function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        // Generate a random index from 0 to i (inclusive)
        const j = Math.floor(Math.random() * (i + 1));

        // Swap elements at indices i and j
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
    }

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
                <h2 className="text-4xl text-center">Try to guess the correct movie!</h2>
            )}
            {!movieSelected ? (
                <div>
                <section className="flex flex-wrap gap-4 align-items-center justify-center m-4">
                    <MoviesOptionsButtons allMoviesToSelect={allMoviesToSelect} handleOptionClick={handleOptionClick} />
                </section>
                </div>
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