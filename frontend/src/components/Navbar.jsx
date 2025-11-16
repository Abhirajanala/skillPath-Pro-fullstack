function Navbar({ onNavigateToHome }) {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <div className="logo" onClick={onNavigateToHome} style={{ cursor: 'pointer' }}>
          SkillPath Pro
        </div>
        <ul className="nav-links">
          <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigateToHome(); }}>Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;