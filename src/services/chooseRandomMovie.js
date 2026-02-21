export function chooseRandomMovie(movies) {
    if (!movies || movies.length === 0) {
        return null;
    }
    const randomIndex = Math.floor(Math.random() * movies.length);
    return movies[randomIndex];
}

export function chooseWrongMovies(movies, correctMovie, numberOfWrongMovies) {
    if (!movies || movies.length === 0) {
        return [];
    }
    const wrongMovies = movies.filter(movie => movie.imdbID !== correctMovie.imdbID);
    const selectedWrongMovies = [];
    for (let i = 0; i < numberOfWrongMovies && wrongMovies.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * wrongMovies.length);
        selectedWrongMovies.push(wrongMovies[randomIndex]);
        wrongMovies.splice(randomIndex, 1); // Remove the selected movie to avoid duplicates
    }
    return selectedWrongMovies;
}