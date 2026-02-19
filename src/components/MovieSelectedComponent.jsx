export default function MovieSelectedComponent({movieSelected}) {
    return (
        <div className="text-center flex-col items-center p-4">
            <h2 className="font-bold text-3xl m-0.5">{movieSelected.Title} - {movieSelected.Year}</h2>
            <div flex className="flex justify-center mt-4">
                <img className="mask-x-from-90% mask-x-to-100% 
                                mask-y-from-90% mask-y-to-100%" 
                    src={movieSelected.Poster} 
                    alt={`Poster for ${movieSelected.Title} - ${movieSelected.Year}`}></img>
            </div>
        </div>
    )
}