import React from 'react';

export const MovieModal = ({ movie, isFav, onFav, onClose, onDownload, onViewMovie }) => {
  const stars = new Array(5).fill(null).map((_, idx) => (
    <span key={idx} className={idx < Math.round(movie.rating / 2) ? 'star filled' : 'star'}>
      ★
    </span>
  ));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button className="close-button" onClick={onClose} aria-label="Close details">
          ×
        </button>
        <div className="modal-grid">
          <img
          src={movie.poster}
          alt={movie.title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://via.placeholder.com/300x450/111111/ffd54f?text=No+Image';
          }}
        />
          <div className="modal-details">
            <div className="modal-header">
              <div>
                <span className="pill">{movie.year}</span>
                <span className="pill">{movie.language}</span>
              </div>
              <button
                className={isFav ? 'fav-button active' : 'fav-button'}
                onClick={() => onFav(movie)}
              >
                ♥
              </button>
            </div>
            <h2>{movie.title}</h2>
            <div className="modal-rating">
              <div className="stars">{stars}</div>
              <span>{movie.rating.toFixed(1)}</span>
            </div>
            <p className="modal-desc">{movie.description}</p>
            <div className="modal-meta-row">
              <div>
                <strong>Director</strong>
                <p>{movie.director}</p>
              </div>
              <div>
                <strong>Duration</strong>
                <p>{movie.duration} mins</p>
              </div>
            </div>
            <div className="modal-meta-row">
              <div>
                <strong>Cast</strong>
                <p>{movie.cast.join(', ')}</p>
              </div>
              <div>
                <strong>Genre</strong>
                <p>{movie.genre.join(', ')}</p>
              </div>
            </div>
            <div className="modal-actions">
              <button className="primary-button" onClick={() => onViewMovie(movie)}>
                View Movie
              </button>
              <button className="secondary-button" onClick={() => onDownload(movie)}>
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
