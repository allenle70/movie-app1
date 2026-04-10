import { useEffect, useMemo, useState } from 'react';
import SearchBar from './components/SearchBar';
import SortDropdown from './components/SortDropdown';
import MovieList from './components/MovieList';
import Pagination from './components/Pagination';

const API_KEY = 'REPLACE_WITH_YOUR_TMDB_API_KEY';
const BASE_URL = 'https://api.themoviedb.org/3';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [sortOption, setSortOption] = useState('default');
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMovies() {
      setLoading(true);
      setError('');

      try {
        const endpoint = query.trim()
          ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
          : `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;

        const response = await fetch(endpoint, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Failed to fetch movie data.');
        }

        const data = await response.json();
        setMovies(Array.isArray(data.results) ? data.results.slice(0, 20) : []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            API_KEY === 'REPLACE_WITH_YOUR_TMDB_API_KEY'
              ? 'Add your TMDB API key in App.js before running the app.'
              : err.message || 'Something went wrong while loading movies.'
          );
          setMovies([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
    return () => controller.abort();
  }, [page, query]);

  useEffect(() => {
    setPage(1);
  }, [query]);

  const displayedMovies = useMemo(() => {
    const sorted = [...movies];

    if (sortOption === 'date') {
      sorted.sort((a, b) => new Date(b.release_date || 0) - new Date(a.release_date || 0));
    } else if (sortOption === 'rating') {
      sorted.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0));
    }

    return sorted;
  }, [movies, sortOption]);

  return (
    <div className="app-shell">
      <header className="hero">
        <h1>Movie Browser</h1>
        <p>Search, sort, and browse popular movies.</p>
      </header>

      <section className="controls">
        <SearchBar query={query} setQuery={setQuery} />
        <SortDropdown sortOption={sortOption} setSortOption={setSortOption} />
      </section>

      {loading && <p className="status-message">Loading movies...</p>}
      {error && <p className="status-message error-message">{error}</p>}
      {!loading && !error && displayedMovies.length === 0 && (
        <p className="status-message">No movies found.</p>
      )}

      <MovieList movies={displayedMovies} />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPrevious={() => setPage((current) => Math.max(current - 1, 1))}
        onNext={() => setPage((current) => Math.min(current + 1, totalPages))}
      />
    </div>
  );
}
