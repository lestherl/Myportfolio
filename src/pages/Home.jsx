import '../style/Home.css'

function Home() {
  return (
    <main className="home" id="home">

      {/* Hero Section */}
      <section className="hero">

        {/* Left Content */}
        <div className="hero-content">

          <p className="hero-label">
            <span></span>
            AVAILABLE FOR WORK · 2026
          </p>

          <h1>
            Building apps
            <br />
            people
            <br />
            <span>actually use.</span>
          </h1>

          <p className="hero-description">
            Full-stack developer specializing in React, Node.js, and
            MongoDB. I build practical, modern web applications
            designed to solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View projects →
            </a>

            <a
              href="/resume.pdf"
              download="resume.pdf"
              className="secondary-button"  
            >
              Download CV ↓
            </a>
          </div>

          <div className="tech-list">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
            <span>JavaScript</span>
          </div>

        </div>


        {/* Code Window */}
        <div className="code-window">

          <div className="window-header">
            <div className="window-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span className="window-title">
              lesther.dev
            </span>
          </div>

          <div className="code-content">
            <p>
              <span className="code-purple">const</span>{' '}
              <span className="code-white">developer</span> = {'{'}
            </p>

            <p className="indent">
              <span className="code-green">name:</span>{' '}
              <span className="code-yellow">'Lesther Albacino'</span>,
            </p>

            <p className="indent">
              <span className="code-green">role:</span>{' '}
              <span className="code-yellow">'Web Developer'</span>,
            </p>

            <p className="indent">
              <span className="code-green">stack:</span>{' '}
              <span className="code-yellow">'MERN'</span>,
            </p>

            <p className="indent">
              <span className="code-green">passion:</span>{' '}
              <span className="code-yellow">'Building'</span>
            </p>

            <p>{'}'}</p>

            <p className="code-cursor">
              <span>_</span>
            </p>
          </div>

        </div>

      </section>

    </main>
  )
}

export default Home