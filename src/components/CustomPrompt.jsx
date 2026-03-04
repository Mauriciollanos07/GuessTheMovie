import { useState } from 'react'

export default function CustomPrompt({ isOpen, onClose, onSubmit, title, placeholder }) {
    const [inputValue, setInputValue] = useState('')

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        if (inputValue.trim()) {
            onSubmit(inputValue.trim())
            setInputValue('')
        }
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-linear-to-b from-red-950 via-red-900 to-red-950 border-2 border-orange-300 rounded-lg p-6 w-80">
                <h2 className="text-orange-100 text-2xl mb-4">{title}</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder={placeholder}
                        className="w-full bg-red-200 text-red-900 p-2 rounded mb-4"
                        autoFocus
                    />
                    <div className="flex gap-2 justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-orange-800 text-orange-300 border-orange-300 border-2 px-4 py-2 rounded hover:bg-orange-300 hover:text-orange-800"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
