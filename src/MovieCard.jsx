import React from "react";

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500/";

const PLACEHOLDER_IMAGE = "https://via.placeholder.com/500x750.png?text=No+Poster";

function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `${POSTER_BASE_URL}${movie.poster_path}`
    : PLACEHOLDER_IMAGE;

  return (
    <div className="movie-card">
      <img
        src={posterUrl}
        alt={`${movie.title} Poster`}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div>
          <p className="movie-details">
            Release Date: {movie.release_date || "N/A"}
          </p>
          <p className="movie-details">
            Rating: {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;