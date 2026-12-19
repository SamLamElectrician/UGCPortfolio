import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUp, ArrowUpRight, ArrowLeft, ArrowRight, MapPin, Instagram, Linkedin, Menu, X, CodeXml, CalendarDays, UsersRound } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource/caveat/latin-700.css'
import './style.css'
import smile from '../smile.svg'
import stage from '../public/frames/stage.jpg'
import audience from '../public/frames/audience.jpg'
import outdoors from '../public/frames/outdoors.jpg'
import reception from '../public/frames/reception.jpg'
import workshop from '../public/frames/workshop.jpg'
import networking from '../public/frames/networking.jpg'

const instagram = 'https://www.instagram.com/hooptyloopsam/?hl=en'
const linkedin = 'https://www.linkedin.com/in/sammy-lam-full-stack-dev-electrician-car-wrapper-it/'
const photos = [
  [stage, 'A packed house', 'A view from the stage looking out across a full auditorium'],
  [reception, 'Between sessions', 'Guests chatting and sharing a meal in a warmly lit hallway'],
  [workshop, 'Hands-on learning', 'A young participant assembling a project at a workshop'],
  [outdoors, 'Off the beaten path', 'Group photo on a woodland hike'],
  [audience, 'Front row seats', 'Attendees watching a talk in a sunlit event space']
]

function Signature() {
  return <a className="signature" href="#home" aria-label="Sammy Lam home">Sammy Lam
    <svg viewBox="0 0 150 14" aria-hidden="true">
      <path d="M3 12Q65 -3 148 5Q72 5 3 12" fill="currentColor" stroke="currentColor" strokeWidth="2"/>
    </svg>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    function update() {
      const current = ['home', 'work', 'experience', 'about', 'contact'].filter(id =>
        document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * 0.4
      )
      setActive(current.at(-1) || 'home')
    }
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}
    onClick={e => { if (e.target.closest('a')) setOpen(false) }}>
    <div className="wrap bar">
      <Signature />
      <nav id="navigation" className={open ? 'open' : ''}>
        {['Home', 'Work', 'Experience', 'About'].map(label =>
          <a key={label} href={'#' + label.toLowerCase()} aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>
        )}
      </nav>
      <div className="actions">
        <a className="social" href={instagram} aria-label="Instagram"><Instagram /></a>
        <a className="social" href={linkedin} aria-label="LinkedIn"><Linkedin /></a>
        <a className="button dark" href="#contact">Let's talk <ArrowUpRight /></a>
        <button className="menu" aria-controls="navigation" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </div>
  </header>
}

function Gallery() {
  const [index, setIndex] = useState(0)
  const move = step => setIndex(i => (i + step + photos.length) % photos.length)
  const [src, caption, alt] = photos[index]
  return <section aria-label="Event photos" aria-roledescription="carousel" className="gallery"
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }}>
    <div className="back-print"><img src={photos[(index + 1) % photos.length][0]} alt="" /></div>
    <figure>
      <img className="shot" src={src} key={src} alt={alt} fetchPriority="high" />
      <figcaption>
        <span aria-live="polite" aria-atomic="true"><span className="sr">{index + 1} of {photos.length}. </span>{caption}</span>
        <div className="controls">
          <button aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
          <button aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </figcaption>
      <img className="sticker" src={smile} alt="" />
    </figure>
  </section>
}

function Hero() {
  return <>
    <div className="wrap hero">
      <div className="intro">
        <p className="label location"><MapPin size={18} strokeWidth={2.5} /> Toronto, Canada</p>
        <h1>Sammy<br/>Lam<svg className="doodle" viewBox="0 0 190 105" fill="none" aria-hidden="true">
          <path d="M6 55C44 103 100 91 90 53C80 14 29 61 85 73C121 81 151 53 174 16M138 27Q161 19 177 11L178 52" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg></h1>
        <p className="bio">I’m a <strong>self-taught software engineer</strong> at <strong>Mimecast</strong>. I also create <strong>UGC</strong> and organize <strong>events</strong>.</p>
        <a className="button" href="#work">View my work <ArrowDown /></a>
      </div>
      <Gallery/>
    </div>
    <div className="stats">
      <dl className="wrap">
        {[[CalendarDays,'100+','Events organized'],[UsersRound,'9K','LinkedIn followers'],[CodeXml,'30+','Hackathons']].map(([Icon, number, title]) =>
          <div key={title}><dt><Icon aria-hidden="true"/>{title}</dt><dd>{number}</dd></div>
        )}
      </dl>
    </div>
  </>
}

const services = [
  [reception, 'UGC & short video', 'I turn a product demo, a first impression or a day behind the scenes into a short video for your social channels.', instagram, 'Talk content on Instagram'],
  [audience, 'Live events', 'From a casual meetup to a packed speaker night, I help shape the program, welcome guests and keep the room moving.', linkedin, 'Plan an event with me'],
  [workshop, 'Hackathons', 'I mentor builders as they shape a rough idea into a project and practice pitching it. I also judge projects and give tech talks.', linkedin, 'Discuss a hackathon']
]

function Work() {
  return <section className="wrap block" id="work">
    <p className="label">What I do</p>
    <h2>My work</h2>
    <div className="services">
      {services.map(([src, name, description, url, link]) => <article key={name}>
        <img loading="lazy" src={src} alt=""/>
        <h3>{name}</h3>
        <p>{description}</p>
        <a href={url}>{link} <ArrowUpRight size={19}/></a>
      </article>)}
    </div>
  </section>
}

function Experience() {
  return <section className="wrap block experience" id="experience">
    <div>
      <p className="label">My career</p>
      <h2>Experience</h2>
      <a href={linkedin}>View my LinkedIn <ArrowUpRight size={19}/></a>
    </div>
    <div className="roles">
      <article>
        <p className="label">Current</p>
        <h3>Software Engineer at Mimecast</h3>
        <p>I work on software that helps customers manage cybersecurity risks. My engineering work spans Java services built with Micronaut, AWS infrastructure and monitoring for the products I ship.</p>
      </article>
      <article>
        <p className="label">Previously</p>
        <h3>Elevate Security</h3>
        <p>I worked with customers to troubleshoot technical issues and stayed with the team when Mimecast acquired Elevate Security.</p>
      </article>
      <article>
        <p className="label">Before software</p>
        <h3>Electrical work, IT &amp; car wrapping</h3>
        <p>Before I taught myself to code, I worked in the electrical trade. I also ran businesses in IT and car wrapping.</p>
      </article>
    </div>
  </section>
}

function App() {
  return <div id="home">
    <Header />
    <main>
      <Hero/>
      <Work/>
      <Experience/>
      <section className="wrap block about" id="about">
        <img loading="lazy" src={networking} alt="Small groups meeting at an evening event"/>
        <div>
          <p className="label">About me</p>
          <h2>Hey, I’m Sammy.</h2>
          <p>People I met at Toronto meetups and hackathons helped me grow as an engineer. Now I get to return the favor by mentoring teams and giving tech talks.</p>
          <p>Today I help build community through <strong>APIs and IPAs</strong>, <strong>Techtank</strong> and <strong>React + Native</strong>. Online, I support <strong>BobaTalks</strong> and <strong>Northern Dev</strong>.</p>
          <p>My work on camera and at events often overlaps. I can help you plan a launch, capture what happens on the day and turn those moments into short videos for your audience.</p>
        </div>
      </section>
    </main>
    <footer id="contact">
      <div className="wrap block">
        <h2>Let’s talk.</h2>
        <p>Have a campaign brief or an event date in mind? Email me at <a className="email" href="mailto:Sam@HooptyUGC.com">Sam@HooptyUGC.com</a>.</p>
        <div className="links">
          <a className="button" href={instagram}><Instagram /> Instagram <ArrowUpRight/></a>
          <a className="button" href={linkedin}><Linkedin /> LinkedIn <ArrowUpRight/></a>
        </div>
        <div className="end">© {new Date().getFullYear()} Sammy Lam <a href="#home">Back to top <ArrowUp size={18}/></a></div>
      </div>
    </footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
