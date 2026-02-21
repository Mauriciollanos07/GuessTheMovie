import MovieCard from './MovieCard'

export default function MoviesOptionsButtons({allMoviesToSelect, handleOptionClick}) {
    return (
        <div className="flex flex-wrap gap-4 justify-items-center">
            {allMoviesToSelect.map((movie, i) => (
                <MovieCard key={movie.imdbID} movie={movie} handleOptionClick={handleOptionClick} />
            ))}
        </div>
    )
}