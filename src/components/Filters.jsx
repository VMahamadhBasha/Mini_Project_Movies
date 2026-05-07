import React from 'react';

export const Filters = ({ genre, year, sort, onGenre, onYear, onSort, count, genreOptions, yearOptions, sortOptions }) => (
  <section className="filters-panel">
    <div>
      <label>Genre</label>
      <select value={genre} onChange={(event) => onGenre(event.target.value)}>
        {genreOptions.map((label) => (
          <option key={label} value={label}>
            {label}
          </option>
        ))}
      </select>
    </div>
    <div>
      <label>Year</label>
      <select value={year} onChange={(event) => onYear(event.target.value)}>
        {yearOptions.map((label) => (
          <option key={label} value={label}>
            {label}
          </option>
        ))}
      </select>
    </div>
    <div>
      <label>Sort</label>
      <select value={sort} onChange={(event) => onSort(event.target.value)}>
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
    <div className="result-count">Results: {count}</div>
  </section>
);
