import { Fragment, useLayoutEffect } from 'react'
import { codingProfiles, education, identity, projects, skills } from './data'
import { ExternalLink, Header, Icon } from './uiComponents'
import RuleExample from './RuleExample'
import Projects from './Projects'

function Intro() {
  return (
    <section id="home" className="paired intro">
      <div>
        <h1>{identity.name}</h1>
        <p className="role">{identity.role}</p>
        <p className="specialty">{identity.specialty}</p>
        <p className="statement">I build systems that track objects in video and check what a camera sees against written requirements.</p>
        <div className="meta">
          <span><Icon name="pin" />{identity.location}</span>
          <ExternalLink href={identity.profiles.GitHub}>GitHub</ExternalLink>
          <ExternalLink href={identity.profiles.LinkedIn}>LinkedIn</ExternalLink>
        </div>
        <nav className="project-index" aria-label="Project index">
          {projects.map(project => (
            <a key={project.id} href={'#' + project.id}>
              <span className="eyebrow">{project.number}</span>
              <strong>{project.name}</strong>
              <span className="index-subject">{project.subject}</span>
              <Icon name="down" />
            </a>
          ))}
        </nav>
      </div>
      <RuleExample />
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <h2 className="section-title">Skills</h2>
      <dl>
        {skills.map(([name, icon, tools]) => (
          <div key={name}>
            <dt><Icon name={icon} size={20} />{name}</dt>
            <dd>
              {tools.split(', ').map((tool, index) => (
                <Fragment key={tool}>
                  {index > 0 && ', '}
                  <span className="whitespace-nowrap">{tool}</span>
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function About() {
  return (
    <section id="about">
      <h2 className="section-title">About</h2>
      <div className="paired background">
        <div>
          <p className="bio">I’m an early-career AI/ML engineer in {identity.location}.
            In my personal projects, I look for cases where the right answer hides a mistake.
            WasteScope can count every bin correctly even if two bins swap identities.
            That’s why I check the tracks as well as the totals.</p>
          <h3>Problem solving</h3>
          <p>I’ve solved 500+ data structures and algorithms problems across Codeforces,
            LeetCode, CodeChef, HackerRank and Coding Ninjas combined.</p>
          <div className="links">
            {Object.entries(codingProfiles).map(([name, href]) =>
              <ExternalLink key={name} href={href}>{name}</ExternalLink>
            )}
          </div>
        </div>
        <section id="experience">
          <h3>Education</h3>
          {education.map(item => (
            <div key={item.school} className="degree">
              <p className="eyebrow">{item.dates}</p>
              <h4>{item.degree}</h4>
              <p>{item.school}{item.grade && ' · ' + item.grade}</p>
            </div>
          ))}
        </section>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact">
      <h2 className="section-title">Contact</h2>
      <div className="paired">
        <p>I’m open to junior AI/ML roles, internships and research collaborations. Get in touch if you’d like to work together.</p>
        <div>
          <a className="email" href={'mailto:' + identity.email}>{identity.email}</a>
          <div className="links">
            {Object.entries(identity.profiles).map(([name, href]) =>
              <ExternalLink key={name} href={href}>{name}</ExternalLink>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useLayoutEffect(() => {
    // On a direct visit the browser can resolve the hash before React mounts.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="wrap" tabIndex={-1}>
        <Intro />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="wrap">© {new Date().getFullYear()} {identity.name}</footer>
    </>
  )
}
