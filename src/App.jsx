import { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";
import "./App.css";

const API_KEY = import.meta.env.VITE_APP_TMDB_API_KEY;
const API_BASE_URL = "https://api.themoviedb.org/3";

function App() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [sortBy, setSortBy] = useState("popularity.desc");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        let endpoint;
        let params;

        if (searchTerm) {
          endpoint = `${API_BASE_URL}/search/movie`;
          params = {
            api_key: API_KEY,
            query: searchTerm,
            page: page,
          };
        } else {
          endpoint = `${API_BASE_URL}/discover/movie`;
          params = {
            api_key: API_KEY,
            sort_by: sortBy,
            page: page,
          };
        }

        const response = await axios.get(endpoint, { params });
        setMovies(response.data.results);
        setTotalPages(response.data.total_pages);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, [page, searchTerm, sortBy]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setPage(1);
  };

  const nextPage = () => {
    if (page < totalPages) {
      setPage((prevPage) => prevPage + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage((prevPage) => prevPage - 1);
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1 className="header-title">Movie Explorer</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Search for a movie..."
            className="search-input"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <select
            className="sort-dropdown"
            value={sortBy}
            onChange={handleSortChange}
          >
            <option value="popularity.desc">Sort By</option>
            <option value="primary_release_date.asc">Release Date (Asc)</option>
            <option value="primary_release_date.desc">Release Date (Desc)</option>
            <option value="vote_average.asc">Rating (Asc)</option>
            <option value="vote_average.desc">Rating (Desc)</option>
          </select>
        </div>
      </header>

      <main className="main-content">
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <div className="pagination">
          <button
            className="pagination-button"
            onClick={prevPage}
            disabled={page === 1}
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {page} of {totalPages}
          </span>
          <button
            className="pagination-button"
            onClick={nextPage}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
