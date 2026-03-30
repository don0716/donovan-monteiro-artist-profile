import { 
  FaInstagram, 
  FaFacebookF, 
  FaEnvelope,
  FaPhone 
} from "react-icons/fa"

const Contact = () => {
  return (
    <section id="contact" className="section">

      <h2>
        LET'S MAKE <span>RHYTHM</span>
      </h2>

      <div className="contact-container">

        {/* LEFT SIDE — FORM */}

        <form className="contact">

          <input 
            type="text" 
            placeholder="Full Name"
          />

          <input 
            type="email" 
            placeholder="Email"
          />

          <textarea 
            rows="5"
            placeholder="Message"
          />

          <button className="btn-primary">
            Send Message
          </button>

        </form>


        {/* RIGHT SIDE — SOCIAL */}

        <div className="contact-social">

          <a 
            href="https://instagram.com/donovan_monteiro"
            target="_blank"
            rel="noopener noreferrer"
            className="social-box"
          >
            <FaInstagram />
            <span>Instagram</span>
          </a>


          <a 
            href="https://www.facebook.com/donovan.c.monteiro/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-box"
          >
            <FaFacebookF />
            <span>Facebook</span>
          </a>


          <a 
            href="mailto:donmonteiro16@gmail.com?subject=Drum Booking Inquiry"
            className="social-box"
          >
            <FaEnvelope />
            <span>Email</span>
          </a>


          <a 
            href="tel:+919049116818"
            className="social-box"
          >
            <FaPhone />
            <span>Contact</span>
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact