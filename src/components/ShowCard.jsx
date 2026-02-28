export default function ShowCard({ show, onClick }) {
    const Component = onClick ? 'button' : 'div'
    
    return (
        <Component 
            onClick={onClick}
            className={`bg-orange-900 p-4 rounded-lg text-left w-fit ${onClick ? 'hover:bg-orange-800 cursor-pointer transition-colors' : ''}`}
        >
            <h3 className="text-xl font-bold mb-2">{show.Title}</h3>
            {show.Poster && (
                <img 
                    src={show.Poster} 
                    alt={show.Title}
                    className="w-full rounded mb-2"
                />
            )}
            <p className="text-sm mb-2">
                {show.showType} • {show.releaseYear}
            </p>
            {show.streamingOptions?.us && (
                <div className="mt-2">
                    <p className="font-bold mb-1">Available on:</p>
                    <div className="flex flex-wrap gap-2">
                        {show.streamingOptions.us.map((option, idx) => (
                            <span 
                                key={idx}
                                className="bg-orange-700 px-2 py-1 rounded text-xs"
                            >
                                {option.service.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </Component>
    )
}
