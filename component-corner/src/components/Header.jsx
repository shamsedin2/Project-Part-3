import './Header.css';

function Header({ storeName }) {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-logo">{storeName}</h1>
        <nav className="header-nav">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-icons">
          <span className="icon">🔍</span>
          <span className="icon">🛒</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
