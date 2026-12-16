import { useState } from "react"
import { Link } from "react-router-dom"
import { projects, roles } from "../content"
import Thumb from "../components/Thumb"

const skills = [
  "TypeScript",
  "JavaScript",
  "Python",
  "C#",
  "React",
  "React Native",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Flask",
]

export default function HomePage() {
  const [active, setActive] = useState(0)
  const role = roles[active]

  return (
    <div className="page home">
      <section className="hero">
        <p className="hello">Hi, my name is</p>
        <h1>Yonis Abokar.</h1>
        <h2>Software engineer in Toronto.</h2>
        <p className="lede">DiscordAI, a job search desk, and a driving-school platform.</p>
        <a className="resume resume-lg" href="mailto:yabokar@gmail.com">
          Get in touch
        </a>
      </section>

      <section id="about" className="block">
        <h2 className="section-title">
          <span>01.</span> About
        </h2>
        <div className="about-grid">
          <div>
            <p>
              Honours Bachelor of Software Engineering, York University. AWS Certified Cloud
              Practitioner, 2024. I spend most of my time on full-stack products and the data
              systems behind them.
            </p>
            <p>
              Recent work includes a production booking platform for a driving school, C# tools for
              acoustic leak detection, and the anonymization pipeline that SafeGPT is built from.
            </p>
            <p>A few tools I use often:</p>
            <ul className="skill-grid">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div className="portrait" aria-hidden="true">
            <span>YA</span>
          </div>
        </div>
      </section>

      <section id="experience" className="block">
        <h2 className="section-title">
          <span>02.</span> Where I’ve worked
        </h2>
        <div className="jobs">
          <div className="job-tabs" role="tablist" aria-label="Roles">
            {roles.map((item, index) => (
              <button
                key={`${item.org}-${item.period}`}
                type="button"
                role="tab"
                id={`tab-${index}`}
                aria-selected={index === active}
                aria-controls={`panel-${index}`}
                className={index === active ? "is-active" : undefined}
                onClick={() => setActive(index)}
              >
                {item.org}
              </button>
            ))}
          </div>
          <div
            className="job-panel"
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
          >
            <h3>
              {role.title} <span>@ {role.org}</span>
            </h3>
            <p className="job-when">
              {role.period} · {role.place}
            </p>
            <ul>
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="work" className="block">
        <h2 className="section-title">
          <span>03.</span> Some things I’ve built
        </h2>
        <ol className="featured">
          {projects.map((project, index) => (
            <li key={project.slug} className={index % 2 === 1 ? "flip" : undefined}>
              {project.to ? (
                <Link className="featured-media" to={project.to}>
                  <Thumb kind={project.thumb} />
                </Link>
              ) : (
                <a className="featured-media" href={project.href} target="_blank" rel="noreferrer">
                  <Thumb kind={project.thumb} />
                </a>
              )}
              <div className="featured-copy">
                <p className="featured-kicker">{project.status}</p>
                <h3>
                  {project.to ? (
                    <Link to={project.to}>{project.title}</Link>
                  ) : (
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.title}
                    </a>
                  )}
                </h3>
                <p>{project.summary}</p>
                <span className="featured-actions">
                  {project.to ? (
                    <Link className="featured-link" to={project.to}>
                      Case study
                    </Link>
                  ) : null}
                  <a className="featured-link" href={project.href} target="_blank" rel="noreferrer">
                    {project.to ? "GitHub" : "Open"}
                  </a>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="block contact">
        <h2 className="section-title center">
          <span>04.</span> What’s next?
        </h2>
        <h3>Get in touch</h3>
        <p className="lede">
          I am looking for a software role in Toronto. If you have a product to build or a seat to
          fill, write me.
        </p>
        <a className="resume resume-lg" href="mailto:yabokar@gmail.com">
          yabokar@gmail.com
        </a>
      </section>
    </div>
  )
}
