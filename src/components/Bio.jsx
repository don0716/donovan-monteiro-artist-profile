const Bio = () => {
  return (
    <section id="bio" className="section">

      <div className="grid-2">

        <div className="video-container">
          <iframe width="560" height="315" src="https://www.youtube.com/embed/efL0PK2HDFg?si=-_1BWPsyJ5JDWgCW&amp;start=410" title="YouTube video player" frameborder="1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        <div>
          <h2>
            THE DRUMMER <br/>
            <span>BEHIND THE BEAT</span>
          </h2>

          <p>
            Donovan Cain Monteiro is a live and session drummer based in India, known for his 
            powerful groove, musical sensitivity, and dynamic stage presence. With years 
            of performance experience across concerts, studio sessions, and live events, 
            he has built a reputation for adapting effortlessly across multiple genres 
            while maintaining a distinct musical identity.
          </p> <br />

          <p>
            From high-energy rock performances to tight pop grooves and laid-back reggae 
            rhythms, Donovan brings precision, feel, and professionalism to every stage. 
            Whether performing with bands, backing artists, or working in studio 
            environments, his focus remains the same — serving the music and elevating 
            every performance.
          </p> <br />

          <div className="tags">
            <span>Rock | </span>
            <span>Retro | </span>
            <span>Pop | </span>
            <span>Reggae | </span>
            <span>Live Sessions | </span>
            <span>Studio Work </span>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Bio