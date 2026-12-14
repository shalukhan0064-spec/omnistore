function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <h1 className="logo">OmniStore</h1>
      <button className="cart-btn" onClick={onCartClick} aria-label="Open cart">
        🛒 <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}

export default Header;
