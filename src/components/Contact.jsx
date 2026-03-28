const Contact = () => {
  return (
    <section id="contact" className="section">

      <h2>
        LET'S MAKE <span>RHYTHM</span>
      </h2>

      <form className="contact">

        <input placeholder="Full Name"/>
        <input placeholder="Email"/>
        <textarea placeholder="Message"/>

        <button className="btn-primary">
          Send Message
        </button>

      </form>

    </section>
  )
}

export default Contact