import React from 'react';

export const Header = ({ search, onSearch, view, onView, favCount, banner }) => (
  <header className="page-header">
    <div className="title-banner-wrap">
      <img src={banner} alt="Telugu Movie Vault" className="title-banner" />
    </div>
    <div className="brand-row">
      <div>
        <div className="brand-mark">T</div>
        <div>
          <h1>Telugu Movie Vault</h1>
          <p>Discover, filter, and favourite cinematic hits.</p>
        </div>
      </div>
      <div className="tabs-row">
        <button className={view === 'home' ? 'tab active' : 'tab'} onClick={() => onView('home')}>
          Home
        </button>
        <button className={view === 'fav' ? 'tab active' : 'tab'} onClick={() => onView('fav')}>
          Favourites <span className="badge">{favCount}</span>
        </button>
      </div>
    </div>
    <div className="search-row">
      <input
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Search Telugu movies..."
      />
    </div>
  </header>
);
