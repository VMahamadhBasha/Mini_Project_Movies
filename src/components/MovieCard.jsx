import React from 'react';

export const MovieCard = ({ movie, isFav, onFav, onView, onDownload }) => {
  const stars = new Array(5).fill(null).map((_, idx) => (
    <span key={idx} className={idx < Math.round(movie.rating / 2) ? 'star filled' : 'star'}>
      ★
    </span>
  ));

  return (
    <article className="movie-card" onClick={() => onView(movie)}>
      <div className="poster-wrap">
        <img
          src={movie.poster}
          alt={movie.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://via.placeholder.com/300x450/111111/ffd54f?text=No+Image';
          }}
        />
        <button
          className={isFav ? 'fav-button active' : 'fav-button'}
          onClick={(event) => {
            event.stopPropagation();
            onFav(movie);
          }}
          aria-label="Toggle favourite"
        >
          ♥
        </button>
      </div>
      <div className="movie-info">
        <div>
          <h3>{movie.title}</h3>
          <p className="meta">
            <span>{movie.year}</span>
            <span>{movie.language}</span>
          </p>
        </div>
        <div className="genre-tags">
          {movie.genre.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="rating-row">
          <div className="stars">{stars}</div>
          <span className="rating-pill">{movie.rating.toFixed(1)}</span>
        </div>
        <div className="card-actions">
          <button
            className="action-button"
            onClick={(event) => {
              event.stopPropagation();
              onView(movie);
            }}
          >
            View
          </button>
          <button
            className="action-button secondary"
            onClick={(event) => {
              event.stopPropagation();
              onDownload(movie);
            }}
          >
            Download
          </button>
        </div>
      </div>
    </article>
  );
};
