import heroImage from "../assets/hero.jpeg"

const Hero = () => {
  return (
   <section className="hero">

  <div className="hero-content">

    <p className="subtitle fade-up delay-1">
      VERSATILE LIVE AND SESSION DRUMMER
    </p>

    <h1 className="fade-up delay-2">
      DONOVAN <br/>
      <span>CAIN MONTEIRO</span>
    </h1>

    <p className="hero-desc fade-up delay-3">
      <span className="genres">
        Rock • Retro • Pop • Reggae • Hard Rock
      </span>
      <br />
      <span className="desc-text">
        Delivering powerful live performances with over a decade of rhythm, groove, musicality and stage experience.
      </span>
    </p>

    <div className="hero-buttons fade-up delay-4">
      <a href="#contact">
        <button className="btn-primary">
          Book Performance
        </button>
      </a>

      <a href="#bio">
        <button className="btn-outline">
          Learn More
        </button>
      </a>
    </div>

  </div>

  <div className="hero-image fade-right delay-3">
    <img src={heroImage} alt="Donovan Drummer" />
  </div>

</section>
  )
}

export default Hero