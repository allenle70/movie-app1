export default function SortDropdown({ sortOption, setSortOption }) {
  return (
    <div className="sort-wrapper">
      <label htmlFor="sort-select">Sort by:</label>
      <select
        id="sort-select"
        value={sortOption}
        onChange={(event) => setSortOption(event.target.value)}
        className="sort-select"
      >
        <option value="default">Default</option>
        <option value="date">Release Date</option>
        <option value="rating">Average Rating</option>
      </select>
    </div>
  );
}
