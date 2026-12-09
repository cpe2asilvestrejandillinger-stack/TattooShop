import './HomePage.css'
import './AboutPage.css'
import artistImage from '../../assets/artist.jpg'
import PublicLayout from './PublicLayout'

const navigationLinks = [
  ['Home', '/#home'],
  ['Portfolio', '/#portfolio'],
  ['Pain Guide', '/#pain-guide'],
  ['Estimator', '/#estimator'],
  ['1/1 Flash', '/#flash'],
  ['Location', '/#location'],
  ['Contact', '/#contact'],
  ['About', '/about'],
]

export default function AboutPage() {
  return (
    <div className="home-page__root about-page">
      <PublicLayout>
      <nav className="home-page__navbar" aria-label="Main navigation">
        <a href="/#home" className="about-page__brand home-page__brand">
          <span className="home-page__brand-mark"><img src={artistImage} alt="" className="home-page__brand-image" /></span>
          <span>
            <span className="home-page__brand-name">AirWizard Tattoo</span>
            <span className="home-page__brand-location">Guiguinto, Bulacan</span>
          </span>
        </a>
        <div className="home-page__desktop-nav">
          {navigationLinks.map(([label, href]) => (
            <a key={label} href={href} className={`home-page__nav-link${label === 'About' ? ' is-active' : ''}`}>{label}</a>
          ))}
        </div>
        <div className="home-page__nav-actions">
          <a href="/#portfolio" className="home-page__book-session-button">View Portfolio</a>
        </div>
      </nav>

      <main>
        <section className="about-page__hero">
          <div className="about-page__hero-copy">
            <p className="about-page__eyebrow">The artist behind the ink</p>
            <h1>About <span>Me</span></h1>
            <p className="about-page__intro">I’m the artist behind AirWizard Tattoo in Guiguinto, Bulacan. Every piece starts with a conversation and a sketch, then takes shape around the person who will wear it.</p>
            <a className="about-page__cta" href="/#portfolio">Explore the portfolio</a>
          </div>
          <figure className="about-page__portrait">
            <img src={artistImage} alt="AirWizard Tattoo artist" />
            <figcaption><span>AirWizard Tattoo</span><small>Guiguinto, Bulacan</small></figcaption>
          </figure>
        </section>

        <section className="about-page__details" aria-label="Artist and studio details">
          <article className="about-page__card about-page__story">
            <p className="about-page__eyebrow">My approach</p>
            <h2>Personal work, made with care.</h2>
            <p>From the first idea to the finished tattoo, the process is collaborative. We’ll talk through your reference, placement, and style so the final design feels considered and unmistakably yours.</p>
          </article>
          <article className="about-page__card">
            <p className="about-page__eyebrow">Specialties</p>
            <h2>Styles I work in</h2>
            <ul><li>Fine line</li><li>Cyberwork</li><li>Japanese</li><li>Ornamental</li><li>Blackwork</li></ul>
          </article>
          <article className="about-page__card">
            <p className="about-page__eyebrow">A clean, careful session</p>
            <h2>Hygiene &amp; safety</h2>
            <p>Fresh single-use needles and sterile supplies for each client, disinfected work surfaces, and careful aftercare guidance are part of every appointment.</p>
          </article>
          <article className="about-page__card about-page__experience">
            <p className="about-page__eyebrow">Experience</p>
            <h2>Years of experience</h2>
            <p>15+ years creating custom tattoos.</p>
          </article>
        </section>
      </main>

      </PublicLayout>
    </div>
  )
}