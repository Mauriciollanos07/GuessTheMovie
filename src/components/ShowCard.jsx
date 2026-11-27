export default function ShowCard({ show, onClick, country = 'us' }) {
    const Component = onClick ? 'button' : 'div'

    return (
        <Component 
            onClick={onClick}
            className={`bg-orange-900 p-4 rounded-lg text-left w-fit md:max-w-[60vw] ${onClick ? ' hover:bg-orange-800 cursor-pointer transition-colors' : ''}`}
        >
            <h3 className="text-xl font-bold mb-2">{show.Title}</h3>
            <p className="text-sm mb-2">
                {show.showType} • {show.releaseYear}
            </p>
            <div className="flex flex-col md:flex-row gap-4">
                {show.Poster && (
                    <img 
                        src={show.Poster} 
                        alt={show.Title}
                        className="rounded mb-2 md:h-[35vh] object-cover"
                    />
                )}
                {show.streamingOptions?.[country] && (
                    <div className="mt-2">
                        <p className="font-bold mb-1">Available on:</p>
                        <div className="flex flex-wrap gap-2">
                            {show.streamingOptions[country].map((option, idx) => (
                                <span 
                                    key={idx}
                                    className="bg-orange-700 px-2 py-1 rounded text-xs"
                                >
                                    {option.service.name}{option.type ? ` (${option.type})` : ''}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Component>
    )
}
