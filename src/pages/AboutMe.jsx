import '../style/About.css'
import profile from "../assets/pictures/pic.jpg"

function About() {
  return (
    <section className="about-section" id="about">

      {/* Section Header */}
      <div className="about-header">
        <div>
          <p className="section-label">
            <span></span>
            GET TO KNOW ME
          </p>

          <h2>About me.</h2>
        </div>

        <p className="about-number">
          01 / ABOUT
        </p>
      </div>


      {/* Main About Content */}
      <div className="about-content">

        {/* Text */}
        <div className="about-text">

          <h3>
            A developer who enjoys
            <span> turning ideas into
            working applications.</span>
          </h3>

          <p>
            I'm an Information Technology graduate and aspiring
            full-stack developer who enjoys building practical
            web applications and solving real-world problems
            through technology.
          </p>

          <p>
            I primarily work with React, Node.js, Express.js,
            and MongoDB. I enjoy working across both frontend
            and backend development, from designing user
            interfaces to building APIs and managing data.
          </p>

          <p>
            I'm continuously improving my skills through
            personal projects and hands-on development,
            with a goal of becoming a professional software
            developer.
          </p>

        </div>


        {/* Profile Card */}
        <div className="about-profile">

          <div className="profile-top">
            <span>DEVELOPER</span>

            <span className="profile-status">
              ● ONLINE
            </span>
          </div>

          <div className="profile-icon">
            <img
              src={profile}
              alt="Lesther Albacino"
            />
          </div>
          <h3>
            Lesther Albacino
          </h3>

          <p>
            Full-Stack Developer
          </p>

          <div className="profile-line"></div>

          <div className="profile-stack">
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
          </div>

        </div>

      </div>


      {/* Stats */}
      <div className="about-stats">

        <div className="stat-card">
          <span className="stat-number">2026</span>
          <span className="stat-label">IT Graduate</span>
        </div>

        <div className="stat-card">
          <span className="stat-number">MERN</span>
          <span className="stat-label">Development Stack</span>
        </div>

        <div className="stat-card">
          <span className="stat-number">03+</span>
          <span className="stat-label">Projects Built</span>
        </div>

        <div className="stat-card">
          <span className="stat-number">∞</span>
          <span className="stat-label">Always Learning</span>
        </div>

      </div>

    </section>
  )
}

export default About