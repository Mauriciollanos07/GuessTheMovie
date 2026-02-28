// Normalize OMDB API response to common format
export function normalizeOMDBMovie(omdbMovie) {
    return {
        imdbID: omdbMovie.imdbID,
        Title: omdbMovie.Title,
        Year: omdbMovie.Year,
        Poster: omdbMovie.Poster,
        Type: omdbMovie.Type
    }
}

export function normalizeOMDBDetails(omdbDetails) {
    return {
        imdbID: omdbDetails.imdbID,
        Title: omdbDetails.Title,
        Year: omdbDetails.Year,
        Poster: omdbDetails.Poster,
        Director: omdbDetails.Director,
        Genre: omdbDetails.Genre,
        Actors: omdbDetails.Actors,
        Plot: omdbDetails.Plot,
        Runtime: omdbDetails.Runtime,
        Language: omdbDetails.Language,
        Awards: omdbDetails.Awards,
        Rated: omdbDetails.Rated,
        BoxOffice: omdbDetails.BoxOffice,
        Ratings: omdbDetails.Ratings
    }
}

// Normalize MovieOfTheNight API response to common format
export function normalizeMovieOfTheNightShow(show) {
    return {
        imdbID: show.imdbId,
        Title: show.title,
        Year: show.releaseYear?.toString() || 'N/A',
        Poster: show.imageSet?.verticalPoster?.w240 || 'N/A',
        Type: show.showType
    }
}

export function normalizeMovieOfTheNightDetails(show) {
    return {
        imdbID: show.imdbId,
        Title: show.title,
        Poster: show.imageSet?.verticalPoster?.w240 || 'N/A',
        showType: show.showType,
        releaseYear: show.releaseYear,
        streamingOptions: show.streamingOptions
    }
}
