import { useState } from "react"

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">

     <a href="#" className="logo">
        <div>
          <h3>DONOVAN</h3>
          <span>CAIN MONTEIRO</span>
        </div>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#bio" onClick={() => setMenuOpen(false)}>BIO</a>
        {/* <a href="#journey" onClick={() => setMenuOpen(false)}>Journey</a> */}
        {/* <a href="#performances" onClick={() => setMenuOpen(false)}>Performances</a> */}
        {/* <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a> */}
        <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
      </div>

      <a href="#contact" className="desktop-btn">
        <button className="btn-primary">
          Book Now
        </button>
      </a>

      {/* Hamburger */}
      <div 
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

    </nav>
  )
}

export default Navbar