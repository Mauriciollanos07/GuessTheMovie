export default function SearchInput({ 
    value, 
    onChange, 
    onSubmit, 
    placeholder = "Search...", 
    buttonText = "Search",
    loading = false,
    isDisabled = false,
    apiType = "OMDB"
}) {
    return (
        <form
            className="flex flex-col gap-4 my-4 bg-orange-100/80 p-4 rounded-lg opacity-100 border-orange-100/80 border-dashed py-[3vh] border-y-10"
            onSubmit={onSubmit}
        >
            {apiType === "OMDB" ? (
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-center md:gap-2">
                    <input 
                        className="bg-orange-100/20 text-red-900 p-1 w-full md:flex-1 md:max-w-md" 
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        name="search"
                        disabled={isDisabled}
                    />
                    <select name="type" className="bg-orange-100/20 text-red-900 p-1 w-full md:w-auto">
                        <option value="movie">Movie</option>
                        <option value="series">Series</option>
                    </select>
                    <button 
                        className="bg-orange-100 text-orange-800 border-orange-800 border-2 p-1.5 hover:bg-orange-300 hover:text-orange-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
                        type="submit"
                        disabled={loading || isDisabled}
                    >
                        {loading ? 'Searching...' : buttonText}
                    </button>
                </div>
            ) : (
                <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col">
                            <label className="text-red-900 text-sm mb-1">Keyword</label>
                            <input 
                                type="text"
                                name="keyword"
                                className="bg-red-200 text-red-900 p-1"
                                placeholder="Enter plot or title keyword..."
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-red-900 text-sm mb-1">Genre</label>
                            <input 
                                type="text"
                                name="genre"
                                className="bg-red-200 text-red-900 p-1"
                                placeholder="action, comedy, scifi..."
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-red-900 text-sm mb-1">Year Min</label>
                            <input 
                                type="number"
                                name="yearMin"
                                className="bg-red-200 text-red-900 p-1"
                                placeholder="1900"
                                defaultValue="1900"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-red-900 text-sm mb-1">Year Max</label>
                            <input 
                                type="number"
                                name="yearMax"
                                className="bg-red-200 text-red-900 p-1"
                                placeholder="2026"
                                defaultValue="2026"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-red-900 text-sm mb-1">Type</label>
                            <select name="type" className="bg-red-200 text-red-900 p-1">
                                <option value="movie">Movie</option>
                                <option value="series">Series</option>
                            </select>
                        </div>
                        <div className="flex flex-col">
                            <label className="text-red-900 text-sm mb-1">Order By</label>
                            <select name="order" className="bg-red-200 text-red-900 p-1">
                                <option value="rating">Rating</option>
                                <option value="popularity_alltime">Popularity</option>
                                <option value="release_date">Release Date</option>
                            </select>
                        </div>
                    </div>
                    <button 
                        className="bg-orange-100 text-orange-800 border-orange-800 border-2 p-1.5 hover:bg-orange-300 hover:text-orange-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        type="submit"
                        disabled={loading || isDisabled}
                    >
                        {loading ? 'Searching...' : buttonText}
                    </button>
                </div>
            )}
        </form>
    )
}
