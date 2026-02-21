export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <h1 className="text-xl font-bold text-gray-900">
                            Movie Guessing Game
                        </h1>
                        <nav className="hidden md:flex space-x-8">
                            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                                Home
                            </a>
                            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                                About
                            </a>
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <p className="text-center text-gray-400">
                        © 2026 Movie Guessing Game. Built with React & Tailwind CSS.
                    </p>
                </div>
            </footer>
        </div>
    )
}