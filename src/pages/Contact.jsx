import '../style/Contact.css'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* HEADER */}
        <div className="contact-header">
          <div>
            <p className="section-label">
              <span></span>
              GET IN TOUCH
            </p>

            <h2>Let's work<br />together.</h2>
          </div>

          <p className="contact-number">
            05 / CONTACT
          </p>
        </div>

        {/* CONTENT */}
        <div className="contact-content">

          <div className="contact-message">
            <p>
              I'm currently open to junior developer opportunities,
              internships, freelance work, and collaborations.
            </p>

            <p>
              If you have a project, opportunity, or simply want
              to connect, feel free to reach out.
            </p>

            <a
              href="mailto:lestherdechavez2@gmail.com"
              className="contact-email"
            >
              lestherdechavez2@gmail.com
              <span>↗</span>
            </a>
          </div>

          {/* CONTACT LINKS */}
          <div className="contact-links">

            <a
              href="https://github.com/lestherl"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div>
                <span className="contact-label">
                  GITHUB
                </span>

                <span className="contact-value">
                  lestherl
                </span>
              </div>

              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/lestheralbacino"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div>
                <span className="contact-label">
                  LINKEDIN
                </span>

                <span className="contact-value">
                  Lesther Albacino
                </span>
              </div>

              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="tel:YOUR_PHONE"
              className="contact-item"
            >
              <div>
                <span className="contact-label">
                  PHONE
                </span>

                <span className="contact-value">
                  +63 994 9097 819
                </span>
              </div>

              <span className="contact-arrow">↗</span>
            </a>

          </div>
        </div>

        {/* CTA */}
        <div className="contact-cta">
          <p>Have an opportunity?</p>

          <a
            href="mailto:lestherdechavez2@gmail.com"
            className="contact-cta-button"
          >
            Send me an email
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default Contact