import { useState, useEffect } from "react"
import MovieSelectedComponent from "./MovieSelectedComponent"
import MoviesFoundSelectComponent from "./MoviesFoundSelectComponent"

export default function MovieSelectionContainer({ moviesFound, movieToGuess }) {
    const [movieSelected, setMovieSelected] = useState()
    const [selectValue, setSelectValue] = useState("0")

    // Handle selection change from dropdown
    const handleSelectionChange = (e) => {
        const value = e.target.value
        setSelectValue(value)
        const separateIndex = value.split('index-')
        const indexNum = Number(separateIndex[separateIndex.length - 1])
        setMovieSelected(moviesFound[indexNum - 1])
        console.log("Movie selected changed to:", moviesFound[indexNum - 1])
    }

    // clear selection if moviesFound changes
    useEffect(() => {
        setMovieSelected(undefined)
        setSelectValue("0")
    }, [moviesFound])

    return (
        <div className="flex flex-col gap-4 mb-8">
            <MoviesFoundSelectComponent 
                moviesFound={moviesFound} 
                handleSelectionChange={handleSelectionChange} 
                selectedValue={selectValue}
            />
            <hr />
            {movieSelected && (
                <MovieSelectedComponent movieSelected={movieSelected} />
            )}
            {movieSelected === undefined && (
                <p>Please select a movie from the dropdown</p>
            )}
            {movieSelected?.imdbID === movieToGuess?.imdbID ? (
                <h2 className="text-4xl text-center">Congratulations! You guessed the movie!</h2>
            ) : (
                <h2 className="text-4xl text-center">Try to guess the selected movie!</h2>
            )}
        </div>
    )
}