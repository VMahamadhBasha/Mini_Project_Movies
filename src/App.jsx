import React, { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Filters } from './components/Filters';
import { MovieCard } from './components/MovieCard';
import { MovieModal } from './components/MovieModal';
import { Toast } from './components/Toast';
import { MOVIES, genreOptions, yearOptions, sortOptions } from './data/movies';
import titleBanner from './assets/title-banner.jpg';

const loadFavorites = () => {
  try {
    const saved = window.localStorage.getItem('telugu_favorites');
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
};

function App() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [year, setYear] = useState('All');
  const [sort, setSort] = useState('rating');
  const [view, setView] = useState('home');
  const [modal, setModal] = useState(null);
  const [favs, setFavs] = useState(loadFavorites);
  const [toast, setToast] = useState('');

  useEffect(() => {
    window.localStorage.setItem('telugu_favorites', JSON.stringify(favs));
  }, [favs]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 1800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const toggleFav = (movie) => {
    const alreadyFav = favs.includes(movie.id);
    const nextFavs = alreadyFav ? favs.filter((id) => id !== movie.id) : [...favs, movie.id];
    setFavs(nextFavs);
    setToast(alreadyFav ? `${movie.title} removed from favourites` : `${movie.title} added to favourites`);
  };

  const handleDownload = (movie) => {
    setToast(`Download for '${movie.title}' is not available in demo mode.`);
  };

  const handleViewMovie = (movie) => {
    setToast(`Viewing preview for '${movie.title}' is coming soon.`);
  };

  const filteredMovies = useMemo(() => {
    const source = view === 'fav' ? MOVIES.filter((movie) => favs.includes(movie.id)) : MOVIES;
    return source
      .filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase().trim()))
      .filter((movie) => (genre === 'All' ? true : movie.genre.includes(genre)))
      .filter((movie) => (year === 'All' ? true : movie.year === year))
      .sort((a, b) => {
        if (sort === 'rating') return b.rating - a.rating;
        if (sort === 'year') return Number(b.year) - Number(a.year);
        return a.title.localeCompare(b.title);
      });
  }, [search, genre, year, sort, view, favs]);

  return (
    <div className="app-shell">
      <Header
        search={search}
        onSearch={setSearch}
        view={view}
        onView={setView}
        favCount={favs.length}
        banner={titleBanner}
      />
      <Filters
        genre={genre}
        year={year}
        sort={sort}
        onGenre={setGenre}
        onYear={setYear}
        onSort={setSort}
        count={filteredMovies.length}
        genreOptions={genreOptions}
        yearOptions={yearOptions}
        sortOptions={sortOptions}
      />

      <main className="gallery-section">
        {filteredMovies.length === 0 ? (
          <div className="empty-state">
            <h2>No movies found</h2>
            <p>Try adjusting search, filters, or add favourites to see them here.</p>
          </div>
        ) : (
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFav={favs.includes(movie.id)}
                onFav={toggleFav}
                onView={setModal}
                onDownload={handleDownload}
              />
            ))}
          </div>
        )}
      </main>

      {modal && (
        <MovieModal
          movie={modal}
          isFav={favs.includes(modal.id)}
          onFav={toggleFav}
          onClose={() => setModal(null)}
          onDownload={handleDownload}
          onViewMovie={handleViewMovie}
        />
      )}
      {toast && <Toast msg={toast} />}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Nunito:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Nunito', sans-serif; background: #080808; color: #f3f0e8; }
        .app-shell { min-height: 100vh; padding: 24px; background: radial-gradient(circle at top, rgba(255, 184, 28, 0.12), transparent 25%), linear-gradient(180deg, #070707 0%, #0e0e0e 100%); }
        .page-header { max-width: 1180px; margin: 0 auto 20px; padding: 18px 22px; border: 1px solid rgba(255, 184, 28, 0.16); border-radius: 18px; background: rgba(20, 20, 20, 0.88); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25); }
        .title-banner-wrap { width: 100%; overflow: hidden; border-radius: 18px; margin-bottom: 18px; }
        .title-banner { display: block; width: 100%; height: auto; object-fit: cover; }
        .brand-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; }
        .brand-mark { width: 52px; height: 52px; border-radius: 16px; background: linear-gradient(135deg, #ffd54f, #ffb300); display: grid; place-items: center; font-family: 'Cinzel', serif; font-size: 24px; font-weight: 700; color: #080808; box-shadow: 0 10px 20px rgba(255, 184, 28, 0.28); }
        .page-header h1 { margin: 0; font-family: 'Cinzel', serif; font-size: 2rem; letter-spacing: 0.04em; }
        .page-header p { margin: 6px 0 0; color: #d3c8b0; opacity: 0.9; }
        .tabs-row { display: flex; gap: 10px; align-items: center; }
        .tab { border: 1px solid rgba(255, 184, 28, 0.18); background: transparent; color: #f4e9d8; padding: 12px 18px; border-radius: 999px; cursor: pointer; transition: transform 0.2s ease, background 0.2s ease; }
        .tab:hover, .tab.active { background: rgba(255, 184, 28, 0.14); transform: translateY(-1px); }
        .badge { margin-left: 10px; background: #ffd54f; color: #111; padding: 4px 10px; border-radius: 999px; font-size: 0.9rem; font-weight: 700; }
        .search-row { margin-top: 18px; }
        .search-row input { width: 100%; border: 1px solid rgba(255, 184, 28, 0.16); border-radius: 14px; padding: 14px 18px; background: #101010; color: #f6f1e4; font-size: 1rem; transition: border-color 0.2s ease; }
        .search-row input:focus { outline: none; border-color: #ffd54f; box-shadow: 0 0 0 4px rgba(255, 213, 79, 0.12); }
        .filters-panel { max-width: 1180px; margin: 20px auto; display: grid; grid-template-columns: repeat(4, minmax(160px, 1fr)); gap: 16px; align-items: end; }
        .filters-panel label { display: block; margin-bottom: 8px; font-size: 0.9rem; color: #d3c8b0; }
        .filters-panel select { width: 100%; border-radius: 14px; border: 1px solid rgba(255, 184, 28, 0.16); background: #101010; color: #f6f1e4; padding: 12px 14px; font-size: 1rem; }
        .result-count { font-weight: 700; color: #ffd54f; text-align: right; font-size: 1rem; }
        .gallery-section { max-width: 1180px; margin: 0 auto 40px; }
        .movie-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
        .movie-card { cursor: pointer; border-radius: 24px; overflow: hidden; background: #111111; border: 1px solid rgba(255, 255, 255, 0.04); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.24); transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease; display: flex; flex-direction: column; }
        .movie-card:hover { transform: translateY(-6px); border-color: rgba(255, 184, 28, 0.4); box-shadow: 0 30px 80px rgba(255, 184, 28, 0.16); }
        .poster-wrap { position: relative; overflow: hidden; min-height: 340px; background: #1a1a1a; }
        .poster-wrap img { width: 100%; display: block; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
        .movie-card:hover .poster-wrap img { transform: scale(1.06); }
        .fav-button { position: absolute; right: 14px; top: 14px; width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(0, 0, 0, 0.6); color: #f3f0e8; font-size: 1.2rem; cursor: pointer; display: grid; place-items: center; transition: background 0.2s ease, transform 0.2s ease; }
        .fav-button:hover { transform: scale(1.06); background: rgba(255, 184, 28, 0.92); color: #111; }
        .fav-button.active { background: #ffd54f; color: #111; border-color: #ffd54f; }
        .movie-info { padding: 18px; display: flex; flex-direction: column; gap: 12px; flex: 1; color: #f3f0e8; }
        .movie-info h3 { margin: 0; font-size: 1.1rem; letter-spacing: 0.01em; color: #ffffff; word-break: break-word; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5); }
        .meta { display: flex; gap: 10px; font-size: 0.9rem; color: #c8c0aa; }
        .genre-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .tag { background: rgba(255, 184, 28, 0.12); color: #ffd54f; padding: 6px 10px; border-radius: 999px; font-size: 0.8rem; }
        .rating-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
        .stars { display: flex; gap: 2px; font-size: 0.9rem; color: #b7a46f; }
        .star.filled { color: #ffd54f; }
        .rating-pill { background: rgba(255, 184, 28, 0.16); color: #ffd54f; border-radius: 999px; padding: 6px 10px; font-weight: 700; font-size: 0.9rem; }
        .card-actions { display: flex; gap: 10px; margin-top: 10px; }
        .action-button, .primary-button, .secondary-button { border: none; border-radius: 999px; padding: 10px 16px; cursor: pointer; font-weight: 700; transition: transform 0.2s ease, background 0.2s ease; }
        .action-button { background: rgba(255, 255, 255, 0.08); color: #f3f0e8; }
        .action-button:hover { transform: translateY(-1px); background: rgba(255, 184, 28, 0.16); }
        .action-button.secondary { background: rgba(255, 255, 255, 0.04); }
        .modal-backdrop { position: fixed; inset: 0; display: grid; place-items: center; background: rgba(3, 3, 3, 0.85); padding: 24px; z-index: 30; animation: fadeIn 0.24s ease; }
        .modal-card { width: min(100%, 980px); border-radius: 28px; overflow: hidden; background: linear-gradient(180deg, #0f0f0f 0%, #131313 100%); border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0 48px 90px rgba(0, 0, 0, 0.45); animation: slideUp 0.32s ease; position: relative; }
        .close-button { position: absolute; right: 22px; top: 22px; width: 44px; height: 44px; border: none; border-radius: 50%; background: rgba(255, 255, 255, 0.08); color: #fff; font-size: 1.5rem; cursor: pointer; }
        .modal-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 24px; padding: 32px; }
        .modal-grid img { width: 100%; height: auto; border-radius: 22px; object-fit: cover; min-height: 420px; }
        .modal-details { display: flex; flex-direction: column; gap: 18px; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; gap: 18px; }
        .pill { display: inline-flex; background: rgba(255, 184, 28, 0.16); color: #ffd54f; padding: 6px 12px; border-radius: 999px; font-size: 0.85rem; margin-right: 8px; }
        .modal-details h2 { margin: 0; font-size: 2rem; font-family: 'Cinzel', serif; }
        .modal-rating { display: flex; align-items: center; gap: 14px; font-size: 0.95rem; color: #f0e7d9; }
        .modal-desc { margin: 0; line-height: 1.75; color: #d3c8b0; }
        .modal-meta-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
        .modal-meta-row strong { display: block; color: #ffd54f; margin-bottom: 4px; }
        .modal-meta-row p { margin: 0; color: #d3c8b0; line-height: 1.6; }
        .modal-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 10px; }
        .primary-button { background: #ffd54f; color: #111; }
        .secondary-button { background: rgba(255, 255, 255, 0.08); color: #f3f0e8; }
        .primary-button:hover, .secondary-button:hover { transform: translateY(-1px); }
        .toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); background: rgba(255, 184, 28, 0.98); color: #111; padding: 14px 20px; border-radius: 999px; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35); font-weight: 700; z-index: 40; animation: toastIn 0.3s ease; }
        .empty-state { min-height: 320px; display: grid; place-items: center; text-align: center; color: #d3c8b0; border: 1px dashed rgba(255, 184, 28, 0.24); border-radius: 22px; padding: 40px; background: rgba(255, 255, 255, 0.02); }
        .empty-state h2 { margin: 0 0 10px; font-family: 'Cinzel', serif; color: #ffd54f; }
        .empty-state p { margin: 0; max-width: 520px; color: #c8bda3; }
        @media (max-width: 980px) { .movie-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .modal-grid { grid-template-columns: 1fr; } }
        @media (max-width: 680px) { .app-shell { padding: 16px; } .filters-panel { grid-template-columns: 1fr; } .page-header { padding: 18px; } .tab { flex: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes toastIn { from { opacity: 0; transform: translate(-50%, 16px); } to { opacity: 1; transform: translate(-50%, 0); } }
      `}</style>
    </div>
  );
}

export default App;
