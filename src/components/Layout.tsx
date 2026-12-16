import { Link, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"

const titleFor = (pathname: string) => {
  if (pathname.startsWith("/agent")) return "SafeGPT Health Agent — Yonis Abokar"
  if (pathname.startsWith("/graphql")) return "Field Desk GraphQL — Yonis Abokar"
  if (pathname.startsWith("/mesh")) return "Northline — Yonis Abokar"
  if (pathname.startsWith("/pipeline")) return "Copperline ETL — Yonis Abokar"
  if (pathname.startsWith("/work/discordai")) return "DiscordAI — Yonis Abokar"
  if (pathname.startsWith("/work/job-search-desk")) return "Job Search Desk — Yonis Abokar"
  if (pathname.startsWith("/work/proactive-drivers")) return "Proactive Drivers — Yonis Abokar"
  if (pathname.startsWith("/work/learnedwmp")) return "LearnedWMP — Yonis Abokar"
  if (pathname.startsWith("/experience")) return "Experience — Yonis Abokar"
  if (pathname === "/") return "Yonis Abokar — Software Engineer"
  return "Page not found — Yonis Abokar"
}

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
]

export default function Layout() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const onHome = location.pathname === "/"

  useEffect(() => {
    document.title = titleFor(location.pathname)
    setOpen(false)
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Yonis Abokar, home">
            <span>YA</span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="primary-nav" className={open ? "nav open" : "nav"} aria-label="Primary">
            <ol>
              {sections.map((section, index) =>
                onHome ? (
                  <li key={section.id}>
                    <a href={`#${section.id}`} onClick={() => setOpen(false)}>
                      <span>0{index + 1}.</span> {section.label}
                    </a>
                  </li>
                ) : (
                  <li key={section.id}>
                    <Link to={{ pathname: "/", hash: section.id }} onClick={() => setOpen(false)}>
                      <span>0{index + 1}.</span> {section.label}
                    </Link>
                  </li>
                ),
              )}
            </ol>
            <a className="resume" href="mailto:yabokar@gmail.com">
              Email
            </a>
          </nav>
        </div>
      </header>

      <aside className="rail rail-left" aria-label="Social links">
        <ul>
          <li>
            <a href="https://github.com/yabokar1" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/yonisabokar/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </aside>
      <aside className="rail rail-right" aria-label="Email">
        <a href="mailto:yabokar@gmail.com">yabokar@gmail.com</a>
      </aside>

      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>Yonis Abokar · Toronto · <a href="tel:+16475695136">647-569-5136</a></p>
      </footer>
    </>
  )
}
