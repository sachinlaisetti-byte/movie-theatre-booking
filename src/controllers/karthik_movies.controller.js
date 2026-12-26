const Movie = require('../models/karthik_Movie');
const Show = require('../models/sachin_Show');
const ApiError = require('../utils/ApiError');
const { sendSuccess, sendNoContent } = require('../utils/response');

async function createMovie(req, res) {
  const movie = await Movie.create({
    title: req.body.title.trim(),
    duration_min: req.body.duration_min,
    genre: req.body.genre.trim(),
  });
  return sendSuccess(res, 201, movie);
}

async function getMovies(req, res) {
  const movies = await Movie.find().sort({ createdAt: -1 });
  return sendSuccess(res, 200, movies);
}

async function getMovieById(req, res) {
  const movie = await Movie.findById(req.params.id);
  if (!movie) throw new ApiError(404, 'Movie not found');
  return sendSuccess(res, 200, movie);
}

async function updateMovie(req, res) {
  const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!movie) throw new ApiError(404, 'Movie not found');
  return sendSuccess(res, 200, movie);
}

async function deleteMovie(req, res) {
  const movie = await Movie.findById(req.params.id);
  if (!movie) throw new ApiError(404, 'Movie not found');

  const hasShow = await Show.exists({ movie: movie._id });
  if (hasShow) {
    throw new ApiError(409, 'Cannot delete movie because shows depend on it');
  }

  await movie.deleteOne();
  return sendNoContent(res);
}

module.exports = { createMovie, getMovies, getMovieById, updateMovie, deleteMovie };
