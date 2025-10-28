export default function MovieSelectedComponent({movieSelected}) {
    return (
        <div>
            <h2>{movieSelected.Title} - {movieSelected.Year}</h2>
            <div>
                <img src={movieSelected.Poster} alt={`Poster for ${movieSelected.Title} - ${movieSelected.Year}`}></img>
            </div>
        </div>
    )
}