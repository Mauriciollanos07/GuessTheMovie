import SearchInput from './SearchInput'

export default function GameQueryInput({ onSubmit, apiUsed, setApiUsed, isDisabled, loading }) {
    return (
        <>
            <fieldset>
                <legend className="text-orange-300 mb-2 font-bold text-center text-lg">SELECT API</legend>
                <div className="flex gap-4 justify-center">
                    <label className="flex items-center gap-2">
                        <input 
                            type="radio"
                            name="api"
                            value="OMDB"
                            checked={apiUsed === "OMDB"}
                            onChange={() => setApiUsed("OMDB")}
                            disabled={isDisabled}
                        />
                        OMDB API
                    </label>
                    <label className="flex items-center gap-2">
                        <input 
                            type="radio"
                            name="api"
                            value="MOVIEOFTHENIGHT"
                            checked={apiUsed === "MOVIEOFTHENIGHT"}
                            onChange={() => setApiUsed("MOVIEOFTHENIGHT")}
                            disabled={isDisabled}
                        />
                        MOVIEOFTHENIGHT API
                    </label>
                </div>
            </fieldset>
            
            <SearchInput
                onSubmit={onSubmit}
                placeholder="Search by word..."
                buttonText="Search"
                isDisabled={isDisabled}
                apiType={apiUsed}
                loading={loading}
            />
        </>
    )
}
