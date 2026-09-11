import '../style/Skills.css'
import { TfiHtml5 } from "react-icons/tfi";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiVite } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { SiJsonwebtokens } from "react-icons/si";
import { LuDatabaseZap } from "react-icons/lu";
import { BsDatabaseFillGear } from "react-icons/bs";
import { SiFirebase } from "react-icons/si";
import { SiMysql } from "react-icons/si"; 
import { FaGitAlt } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { VscVscodeInsiders } from "react-icons/vsc";
import { SiPostman } from "react-icons/si";
import { IoLogoAndroid } from "react-icons/io";
import { FaJava } from "react-icons/fa";
import { MdApi } from "react-icons/md";

function Skills() {
  const skillGroups = [
    {
      number: '01',
      title: 'Frontend',
      skills: [
        <TfiHtml5 />,
        <FaCss3Alt />,
        <IoLogoJavascript />,
        <FaReact />,
        <RiTailwindCssFill />,
        <SiVite />,
      ],
    },
    {
      number: '02',
      title: 'Backend',
      skills: [
        <FaNodeJs />,
        <SiExpress />,
        <MdApi />,
        <SiJsonwebtokens />,
      ],
    },
    {
      number: '03',
      title: 'Database',
      skills: [
        <LuDatabaseZap />,
        <BsDatabaseFillGear />,
       <SiFirebase />,
        <SiMysql />,
      ],
    },
    {
      number: '04',
      title: 'Tools & Other',
      skills: [
        <FaGitAlt />,
        <FaGithub />,
       <VscVscodeInsiders />,
        <SiPostman />,
        <IoLogoAndroid/>,
        <FaJava />,
      ],
    },
  ]

  return (
    <section className="skills-section" id="skills">
      <div className="skills-header">
        <div>
          <p className="section-label">
            <span></span>
            TECHNOLOGIES & TOOLS
          </p>

          <h2>Skills.</h2>
        </div>

        <p className="skills-count">04 CATEGORIES</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.number}>
            <div className="skill-card-top">
              <span className="skill-number">
                {group.number}
              </span>

              <span className="skill-icon">↗</span>
            </div>

            <h2>{group.title}</h2>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="skills-bottom">
        <div>
          <span className="skills-status-dot"></span>
          <span>Currently learning</span>
        </div>

        <p>
          Continuously improving my development skills
          through projects and hands-on experience.
        </p>
      </div>
    </section>
  )
}

export default Skills