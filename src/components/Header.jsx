function Header({ cartCount, onCartClick, theme, onToggleTheme, user, onLogout }) {
  return (
    <header className="header">
      <a className="logo" href="#">
        <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#f59e0b" />
          <path d="M8 12h16l-1.5 13h-13z" fill="#fff" />
          <path d="M12 13v-2a4 4 0 0 1 8 0v2" fill="none" stroke="#1f2937" strokeWidth="2" />
        </svg>
        <h1>OmniStore</h1>
      </a>
      <div className="actions">
        <button className="icon-btn" onClick={onToggleTheme} aria-label="Switch light or dark mode">
          <span key={theme} className="theme-icon">{theme === "light" ? "🌙" : "☀️"}</span>
        </button>
        {user && (
          <>
            <button className="icon-btn" onClick={onCartClick} aria-label="Open cart">
              🛒 <span className="cart-count">{cartCount}</span>
            </button>
            <button className="icon-btn small" onClick={onLogout}>Log out</button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
