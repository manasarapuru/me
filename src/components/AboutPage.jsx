import { profile } from '../data.js';
import photo from '../docs/intro_prof.jpg';
import Philosophy from './Philosophy.jsx';
import Principles from './Principles.jsx';

// The About page (#/about): photo, name and role, the introduction paragraphs and a link to the resume,
// then the design philosophy and the principles that follow from it.
export default function AboutPage() {
  return (
    <>
      <section className="about-page">
        <div className="container">
          {/* the page's header; the philosophy and principles below sit under it as subheaders */}
          <header className="section-head">
            <h1 className="section-title is-accent">About me</h1>
          </header>
          <div className="about-page-intro">
            <div className="about-page-text">
              <h2 className="about-page-title">{profile.name}</h2>
              <p className="modal-tagline">{profile.role}</p>
              {profile.bio.map((paragraph) => (
                <p key={paragraph} className="about-bio">{paragraph}</p>
              ))}
              <a href="#/resume" className="hero-cue is-light about-resume">
                View my resume
                <span className="hero-cue-arrow" aria-hidden="true">→</span>
              </a>
            </div>
            {/* the photo on the right, its edge in line with the panels below */}
            <div className="about-avatar about-page-avatar">
              <img className="about-photo" src={photo} alt={profile.name} />
            </div>
          </div>
        </div>
      </section>
      <Philosophy />
      <Principles />
    </>
  );
}
