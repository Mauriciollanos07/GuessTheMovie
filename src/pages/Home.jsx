import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <main className="flex flex-col items-center justify-center p-4 font-mono text-orange-100 bg-linear-270 from-red-950 via-red-900 to-red-950 min-h-screen">
            <h1 className="bg-linear-to-r from-orange-300 via-orange-200 to-orange-300 bg-clip-text text-7xl text-transparent m-10 font-extrabold">MOVIE SEARCH-GAME</h1>
            <div className="flex flex-col gap-4 w-full max-w-md">
                <Link 
                    to="/guess-movie"
                    className="bg-red-950 text-orange-300 border-orange-300 border-2 p-4 text-center text-2xl hover:bg-orange-300 hover:text-orange-800 cursor-pointer rounded-lg"
                >
                    Make your guess!
                </Link>
                <div className="bg-gray-700 text-gray-400 border-gray-500 border-2 p-4 text-center text-2xl rounded-lg opacity-50 cursor-not-allowed">
                    Choose the Movie (Coming Soon)
                </div>
                <Link
                    to="/streaming-availability"
                    className="bg-red-950 text-orange-300 border-orange-300 border-2 p-4 text-center text-2xl hover:bg-orange-300 hover:text-orange-800 cursor-pointer rounded-lg"
                >
                    Streaming Availability
                </Link>
            </div>
        </main>
    )
}
