import Home from './pages/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './pages/Project.jsx'
import About from './pages/AboutMe.jsx'
import Certifications from './pages/Certification.jsx'
import Skills from './pages/Skills.jsx'
import Contact from './pages/Contact.jsx'
import Education from './pages/Education.jsx'

function App() {
  return (
<>
  <Navbar/>
  <Home/>
  <About/>
  <Skills/>
  <Projects/>
  <Education/>
  <Certifications/>
  <Contact/>
  </>
  )
  
}
export default App