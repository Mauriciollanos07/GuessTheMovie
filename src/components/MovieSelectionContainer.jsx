import { useState, useEffect, use } from "react"
import MovieSelectedComponent from "./MovieSelectedComponent"
//import MoviesFoundSelectComponent from "./MoviesFoundSelectComponent"
import MoviesOptionsButtons from "./MoviesOptionsButtons"

export default function MovieSelectionContainer({ moviesFound, movieToGuess, wrongMovies, onNextTurn }) {
    const [movieSelected, setMovieSelected] = useState()
    const [onFeedback, setOnFeedback] = useState(false)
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

    const handleOptionClick = (movieImdbId) => {
        const selectedMovie = allMoviesToSelect.find(movie => movie.imdbID === movieImdbId)
        setMovieSelected(selectedMovie)
        setOnFeedback(true)
        console.log("Movie selected changed to:", selectedMovie)
    }

    // clear selection if moviesFound changes
    useEffect(() => {
        setMovieSelected(undefined)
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
            ) : movieSelected.imdbID === movieToGuess.imdbID && onFeedback ? (
                <div>
                    <h2 className="text-4xl text-center text-green-600">Congratulations! You guessed the movie! You get 10 Points</h2>
                    <MovieSelectedComponent movieSelected={movieSelected} />
                    <button onClick={() => { setOnFeedback(false); onNextTurn?.(true); }} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mt-4 block mx-auto">Continue</button>
                </div>
            ) : (
                <div>
                    <h2 className="text-4xl text-center text-red-600">Wrong guess! You don't get Points</h2>
                    <MovieSelectedComponent movieSelected={movieSelected} />
                    <button onClick={() => { setOnFeedback(false); onNextTurn?.(false); }} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mt-4 block mx-auto">Continue</button>
                </div>
            )}
        </div>
    )
}