import '../style/Project.css'
import Ecommerce from "../assets/pictures/e-commerce.png"
import Barangay from "../assets/pictures/barangay.jpg"

function Projects() {
  return (
    <section className="projects-section" id="projects">

      {/* Section Header */}
      <div className="projects-header">
        <div>
          <p className="section-label">
            <span></span>
            SELECTED WORK
          </p>

          <h2>Projects.</h2>
        </div>

        <p className="projects-count">
          03 PROJECTS
        </p>
      </div>


      {/* Featured Project */}
      <article className="project-card featured-project">

        <div className="project-info">

          <p className="project-number">
            01 — FEATURED
          </p>

          <h3>
            ResiKon
          </h3>

          <p className="project-title">
            Barangay Demographics & Emergency Access Portal
          </p>

          <p className="project-description">
            A full-stack barangay management system designed to
            manage resident demographics, emergency reports,
            surveys, and secure access to resident information.
          </p>

          <div className="project-tech">
            <span>React.js</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
          </div>

          <a href="#" className="project-link">
            View project →
          </a>

        </div>


        <div className="project-image">
          <div className="image-placeholder">
            <img
            src={Barangay}
            />
          </div>
        </div>

      </article>


      {/* Other Projects */}
      <div className="project-grid">

        {/* E-Commerce */}
        <article className="project-card small-project">
          <div className="small-project-image">
            <div className="image-placeholder">
              <img
              src={Ecommerce}
              />
            </div>
          </div>

          <div className="small-project-info">

            <p className="project-number">
              02 — WEB
            </p>

            <h3>
              E-Commerce Website
            </h3>

            <p className="project-description">
              A responsive e-commerce frontend built with React
              and Vite, focused on product browsing and a clean
              user experience.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Vite</span>
              <span>Firebase</span>
            </div>

            <a href="https://presentablestore.netlify.app" className="project-link">
              View project →
            </a>

          </div>

        </article>


        {/* Dormitory */}
        <article className="project-card small-project">

          <div className="small-project-image">
            <div className="image-placeholder">
              <span>DORMITORY</span>
            </div>
          </div>

          <div className="small-project-info">

            <p className="project-number">
              03 — MOBILE
            </p>

            <h3>
              Dormitory Management System
            </h3>

            <p className="project-description">
              An Android application for managing dormitory
              information and resident records.
            </p>

            <div className="project-tech">
              <span>Java</span>
              <span>Android</span>
              <span>Firebase</span>
            </div>

            <a href="#" className="project-link">
              View project →
            </a>

          </div>

        </article>

      </div>

    </section>
  )
}

export default Projects