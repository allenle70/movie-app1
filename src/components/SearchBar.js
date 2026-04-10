export default function SearchBar({ query, setQuery }) {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        placeholder="Search for a movie title..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="search-input"
      />
    </div>
  );
}
