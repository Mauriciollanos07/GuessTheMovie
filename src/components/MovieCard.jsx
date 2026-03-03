export default function MovieCard({ movie, handleOptionClick }) {
    const posterSrc = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "/defaultPoster.png"
    
    return (
        <button
            onClick={() => handleOptionClick(movie.imdbID)}
            className="relative w-[80vw] h-[15vh] md:w-48 md:h-72 overflow-hidden rounded-lg border-2 border-orange-300 
                       hover:border-orange-100 hover:scale-105 transition-transform cursor-pointer"
        >
            <img
                src={posterSrc}
                alt={`${movie.Title} poster`}
                className="absolute inset-0 w-full h-full object-cover opacity-25 transition-opacity hover:opacity-100"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-lg">{movie.Title}</h3>
                <p className="text-orange-200">{movie.Year}</p>
            </div>
        </button>
    )
}
