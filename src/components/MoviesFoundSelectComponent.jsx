export default function MoviesFoundSelectComponent({moviesFound, handleSelectionChange, selectedValue}) {
    return (
        <div className="mb-4 m-3.5">
            <label htmlFor="movies-found-select" className="block mb-2 font-medium text-gray-400">
                Select a movie from the found results:
            </label>
            <select value={selectedValue} onChange={handleSelectionChange} id="movies-found-select">
                <option disabled value="0"> -- select an option -- </option>
                {moviesFound.map((m, i)=>(                    
                    <option key = {`${m.Title}-${m.Year}-${i + 1}`} value={`${m.Title} - ${m.Year} index-${i + 1}`}>{`${m.Title} - ${m.Year}`}</option>
                ))}
            </select>
        </div>
    )
}