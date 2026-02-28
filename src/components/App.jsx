import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { ApiProvider } from '../contexts/ApiContext'
import { GameProvider } from '../contexts/GameContext'
import Home from '../pages/Home'
import GuessTheMovie from '../pages/GuessTheMovie'
import StreamingAvailability from '../pages/StreamingAvailability'

export default function App() {
    return (
    <div>
        <BrowserRouter>
            <ApiProvider>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route element={<GameProvider><Outlet /></GameProvider>}>
                        <Route path="/guess-movie" element={<GuessTheMovie />} />
                        {/* Future game routes */}
                    </Route>
                    <Route path="/streaming-availability" element={<StreamingAvailability />} />
                </Routes>
            </ApiProvider>
        </BrowserRouter>
        <footer className="text-center text-sm text-gray-500 mt-8 mb-4">
            <p>Data provided by OMDB API and Streaming Availability API (movieofthenight.com)</p>
            <div className='mb-2 '>
                <a href="https://www.omdbapi.com/" target="_blank" rel="noopener noreferrer" className='text-orange-300 hover:underline'>OMDB API</a>
                <span className="mx-2">|</span>
                <a href="https://movieofthenight.com/" target="_blank" rel="noopener noreferrer" className='text-orange-300 hover:underline'>Movie of the Night API</a>
            </div>
            <p>Site by Mauricio Llanos, check out my Portfolio and other projects</p>
            <div>
                <a href="https://portafolio-maurollanosdev.vercel.app/" target="_blank" rel="noopener noreferrer" className='text-orange-300 hover:underline'>My Portfolio</a>
                <span className="mx-2">|</span>
                <a href="https://github.com/Mauriciollanos07" target="_blank" rel="noopener noreferrer" className='text-orange-300 hover:underline'>GitHub</a>
            </div>
            &copy; {new Date().getFullYear()} Movie Search-Game. All rights reserved.
        </footer>
    </div>

    )
}