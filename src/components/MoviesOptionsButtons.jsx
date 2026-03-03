import MovieCard from './MovieCard'

export default function MoviesOptionsButtons({allMoviesToSelect, handleOptionClick}) {
    return (
        <div className="flex flex-col gap-4 items-center md:flex-row md:flex-wrap md:justify-start">
            {allMoviesToSelect.map((movie, i) => (
                <MovieCard key={movie.imdbID} movie={movie} handleOptionClick={handleOptionClick} />
            ))}
        </div>
    )
}