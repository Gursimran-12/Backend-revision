const express = require('express');
const router = express.Router();
const {getMovies, getMovieById, addMovie, updateMovie, deleteMovie, searchMovies} = require('../controllers/movieController')

// GET all movies
router.get("/", getMovies);

// GET movies by Id
router.get("/:id", getMovieById);

// Search the movie
router.get("/search", searchMovies)

// Add the movies
router.post("/", addMovie);

// Update the Movies
router.put("/:id", updateMovie);

// Delete the Movies
router.delete("/:id", deleteMovie);

// Exports the Movies 
module.exports = router;