const collections = require('../data/movies')

// GET all movies
const getMovies = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Collections Fetched Successfully",
        movies: collections
    });
};

// GET Movies by Id

const getMovieById = (req, res) => {
    const movieId = Number(req.params.id);

    const movie = collections.find((movie) => {
        return movie.id === movieId;
    })

    if (!movie) {
        res.status(404).json({
            success: false,
            message: "Movie does not exists in the Collection"
        });
    };

    res.status(200).json({
        success: true,
        message: "Here is the Requested Movie",
        movie: movie
    })
};

// Add a new Movie
const addMovie = (req, res) => {
    const { title, director, genre, releaseYear, language, ratings } =
        req.body;

    const newId = collections.length === 0 ? 1 :
        Math.max(...collections.map((movie) => movie.id)) + 1;

    const newMovie = {
        id: newId,
        title: title,
        director: director,
        genre: genre,
        releaseYear: releaseYear,
        language: language,
        ratings: ratings,
    }

    collections.push(newMovie);
    res.status(201).json({
        success: true,
        message: "Movie has been added to the collection",
        movie: newMovie
    })
};

// UPDATE MOVIE
const updateMovie = (req, res) => {
    const movieId = Number(req.params.id);
    const movie = collections.find((movie) => {
        return movie.id === movieId;
    });

    if (!movie) {
        res.status(404).json({
            success: false,
            message: "Movie does not Exists"
        })
    }

    const { title, director, genre, releaseYear, language, ratings } = req.body;

    movie.title = title,
        movie.director = director,
        movie.genre = genre,
        movie.releaseYear = releaseYear,
        movie.language = language,
        movie.ratings = ratings

    res.status(200).json({
        success: true,
        message: "Movie updated Successfully",
        movie: movie
    });
};

// DELETE MOVIE

const deleteMovie = (req, res) => {
    const movieId = Number(req.params.id);

    const movieIndex = collections.findIndex((movie) => {
        return movie.id === movieId;
    });

    if (!movieIndex) {
        res.status(404).json({
            success: false,
            message: "Movie does not Exists",
        })
    }

    const deletedMovie = collections.splice(movieIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Movie Deleted Successfully",
        deletedMovie: deletedMovie
    });
};

// Filter

const searchMovies = (req, res) => {
    const { genre, language, director, minRating } = req.query;

    let filteredMovies = collections;

    if (genre) {
        filteredMovies = filteredMovies.filter((movie) => {
            return movie.genre.toLowerCase() === genre.toLowerCase();
        });
    }

    if (language) {
        filteredMovies = filteredMovies.filter((movie) => {
            return movie.language.toLowerCase() === language.toLowerCase();
        });
    }


    if (director) {
        filteredMovies = filteredMovies.filter((movie) => {
            return movie.director.toLowerCase() === director.toLowerCase();
        });
    }

    if (minRating) {
        filteredMovies = filteredMovies.filter((movie) => {
            return movie.ratings >= Number(minRating) ;
        });
    }

    res.status(200).json({
        success: false,
        message: "Here are the Required Movies",
        count: filteredMovies.length(),
        movies: filteredMovies
    });

};

module.exports = {getMovies, getMovieById, addMovie, updateMovie, deleteMovie, searchMovies}