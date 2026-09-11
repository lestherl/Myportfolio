import '../style/Education.css'

function Education() {
  const education = [
    {
      number: '01',
      period: '2023 — 2027',
      degree: 'Bachelor of Science in Information Technology',
      school: 'Innovative College of Science & Technology',
      location: 'Philippines',
      description:
        'Focused on software development, web development, database management, and information technology.',
    }
  ]

  return (
    <section className="education-section" id="education">
      <div className="education-container">

        {/* HEADER */}
        <div className="education-header">
          <div>
            <p className="section-label">
              <span></span>
              EDUCATION
            </p>

            <h2>Education.</h2>
          </div>

          <p className="education-count">
            01 DEGREE
          </p>
        </div>

        {/* EDUCATION LIST */}
        <div className="education-list">
          {education.map((item) => (
            <article
              className="education-card"
              key={item.number}
            >
              <div className="education-number">
                {item.number}
              </div>

              <div className="education-info">

                <div className="education-top">
                  <span className="education-period">
                    {item.period}
                  </span>

                  <span className="education-status">
                    GRADUATE
                  </span>
                </div>

                <h3>
                  {item.degree}
                </h3>

                <p className="education-school">
                  {item.school}
                </p>

                <p className="education-location">
                  {item.location}
                </p>

                <p className="education-description">
                  {item.description}
                </p>

              </div>

              <div className="education-arrow">
                ↗
              </div>
            </article>
          ))}
        </div>

        {/* EDUCATION HIGHLIGHTS */}
        <div className="education-highlights">

          <div className="education-highlight">
            <span className="highlight-number">
              01
            </span>

            <div>
              <h4>Information Technology</h4>
              <p>
                Academic background in technology and software development.
              </p>
            </div>
          </div>

          <div className="education-highlight">
            <span className="highlight-number">
              02
            </span>

            <div>
              <h4>Hands-on Development</h4>
              <p>
                Applied learning through academic and personal projects.
              </p>
            </div>
          </div>

          <div className="education-highlight">
            <span className="highlight-number">
              03
            </span>

            <div>
              <h4>Continuous Learning</h4>
              <p>
                Continuously developing skills in modern web technologies.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Education