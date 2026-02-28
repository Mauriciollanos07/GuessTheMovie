import { Link } from 'react-router-dom'

export default function BackToHome() {
    return (
        <Link to="/" className="text-white font-bold hover:bg-red-500 hover:border-red-500 underline border-green-500 border-2 transition-colors mt-4 inline-block p-4 bg-green-500 rounded-sm">
            ← EXIT
        </Link>
    )
}
