
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="#home" className="navbar-logo">
          Lesther Albacino
          <span className="status-badge">
            Available
          </span>
        </a>

        {/* Navigation */}
        <nav className="navbar-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
        </nav>

        {/* CTA */}
        <a href="#contact" className="navbar-button">
          Let's talk →
        </a>

      </div>
    </header>
  )
}

export default Navbar