import heroImage from "../assets/hero.jpeg"

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="subtitle">
          GOA BASED DRUMMER
        </p>

        <h1>
          DONOVAN <br/>
          <span>CAIN MONTEIRO</span>
        </h1>

        <p className="hero-desc">
          Rock •  Retro • Pop • Reggae. Over a decade of live performance
          experience bringing groove and energy.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">
            Book Performance
          </button>

          <button className="btn-outline">
            Learn More
          </button>
        </div>

      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Donovan Drummer" />
      </div>

    </section>
  )
}

export default Hero