const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const FALLBACK_POSTER = 'https://via.placeholder.com/500x750?text=No+Image';

export default function MovieCard({ movie }) {
  const posterSrc = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : FALLBACK_POSTER;

  return (
    <article className="movie-card">
      <img className="movie-poster" src={posterSrc} alt={movie.title} />
      <div className="movie-info">
        <h2>{movie.title}</h2>
        <p><strong>Release Date:</strong> {movie.release_date || 'N/A'}</p>
        <p><strong>Average Rating:</strong> {movie.vote_average ?? 'N/A'}</p>
      </div>
    </article>
  );
}
