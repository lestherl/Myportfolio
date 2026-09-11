import '../style/Certification.css'

function Certifications() {
  const certifications = [
    {
      number: '01',
      title: 'JavaScript Essentials 1',
      organization: 'Cisco Networking Academy',
      type: 'Certification',
      year: '2026',
      description:
        'Training focused on JavaScript fundamentals, programming concepts, variables, data types, functions, and basic problem solving.',
    },
    {
      number: '02',
      title: 'Web Development Training',
      organization: 'Training / Workshop',
      type: 'Training',
      year: '2026',
      description:
        'Hands-on training focused on developing modern web applications and understanding frontend and backend development.',
    },
    {
      number: '03',
      title: 'MERN Stack Development',
      organization: 'Self-Directed Training',
      type: 'Training',
      year: '2026',
      description:
        'Practical learning and project-based training using React, Node.js, Express.js, and MongoDB.',
    },
  ]

  return (
    <section className="certifications-section" id="certifications">

      {/* Header */}
      <div className="certifications-header">

        <div>
          <p className="section-label">
            <span></span>
            LEARNING & DEVELOPMENT
          </p>

          <h2>Certifications.</h2>
        </div>

        <p className="certifications-count">
          03 CREDENTIALS
        </p>

      </div>


      {/* Certification List */}
      <div className="certifications-list">

        {certifications.map((certification) => (
          <article
            className="certification-card"
            key={certification.number}
          >

            {/* Number */}
            <div className="certification-number">
              {certification.number}
            </div>


            {/* Main Information */}
            <div className="certification-info">

              <div className="certification-top">

                <span className="certification-type">
                  {certification.type}
                </span>

                <span className="certification-year">
                  {certification.year}
                </span>

              </div>

              <h3>
                {certification.title}
              </h3>

              <p className="certification-organization">
                {certification.organization}
              </p>

              <p className="certification-description">
                {certification.description}
              </p>

            </div>


            {/* Arrow */}
            <div className="certification-arrow">
              ↗
            </div>

          </article>
        ))}

      </div>


      {/* Bottom Message */}
      <div className="learning-message">
        <span>+</span>

        <p>
          Continuously learning, improving, and building.
        </p>
      </div>

    </section>
  )
}

export default Certifications