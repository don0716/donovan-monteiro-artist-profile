const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        <h3>DONOVAN</h3>
        <span>CAIN MONTEIRO</span>
      </div>

      <div className="nav-links">
        <a href="#bio">Bio</a>
        <a href="#journey">Journey</a>
        <a href="#performances">Performances</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="btn-primary">
        Book Now
      </button>

    </nav>
  )
}

export default Navbar