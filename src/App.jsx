import { useCallback, useEffect, useRef, useState } from 'react';
import {
  profile,
  credentials,
  themes,
  projects,
  methodLine,
  statusById,
  featuredProjects,
  showFirst,
  showStartHere,
  skillById,
  themesOf,
} from './data.js';
import { parseEmphasis } from './text.js';
import HeroFigure from './components/HeroFigure.jsx';
import IntroOverlay from './components/IntroOverlay.jsx';
import AboutPage from './components/AboutPage.jsx';
import CoverDemo from './components/CoverDemo.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import SkillModal from './components/SkillModal.jsx';
import ContactPage from './components/ContactPage.jsx';
import ResumePage from './components/ResumePage.jsx';

function Header({ theme, onToggleTheme }) {
  const dark = theme === 'dark';
  // On narrow screens the links fold away into a menu, opened with the button at the end of the bar.
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav className={`header-nav ${menuOpen ? 'is-open' : ''}`}>
          <div id="nav-links" className="nav-links">
            <a href="#explore" className="nav-link" onClick={closeMenu}>Work</a>
            <a href="#/about" className="nav-link" onClick={closeMenu}>About me</a>
            <a href="#/resume" className="nav-link" onClick={closeMenu}>Resume</a>
            {/* in the menu on the narrowest screens, where the button in the bar has no room */}
            <a href="#/contact" className="nav-link nav-contact" onClick={closeMenu}>Get in touch</a>
          </div>
          <a href="#/contact" className="btn btn-primary" onClick={closeMenu}>Get in touch</a>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
                </>
              ) : (
                <path d="M20 14.5A8 8 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5z" strokeLinejoin="round" />
              )}
            </svg>
          </button>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ figureRef, headlineRef, revealed, figureVisible }) {
  return (
    <section className={`hero ${revealed ? 'is-revealed' : ''}`} id="top">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-headline">
            {/* Left blank until the intro's headline has landed on this spot, then shown in its place. */}
            <h1 ref={headlineRef} className={`hero-statement ${figureVisible ? '' : 'is-hidden'}`}>
              {parseEmphasis(profile.statement[0]).map((piece, i) =>
                piece.strong ? <em key={i}>{piece.text}</em> : piece.text
              )}
            </h1>
            {/* what the work is, fading in with the rest of the hero copy */}
            <p className="hero-lede hero-copy">
              {parseEmphasis(profile.lede).map((piece, i) => (piece.strong ? <em key={i}>{piece.text}</em> : piece.text))}
            </p>
          </div>

          <div className="hero-side">
            {/* Hidden while the intro plays; the intro's disk glides onto this spot and this one takes over. */}
            <HeroFigure figureRef={figureRef} className={figureVisible ? '' : 'is-hidden'} sceneOnly />
          </div>
        </div>

        <div className="hero-sub hero-copy">
          {profile.statement.slice(1).map((sentence) => (
            <p key={sentence} className="hero-intro">
              {parseEmphasis(sentence).map((piece, i) => (piece.strong ? <em key={i}>{piece.text}</em> : piece.text))}
            </p>
          ))}
          <ul className="hero-tags" aria-label="Skills">
            {profile.heroTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="hero-cues">
            <a href="#explore" className="hero-cue">
              Explore my work
              <span className="hero-cue-arrow" aria-hidden="true">↓</span>
            </a>
            <a href="#/about" className="hero-cue">
              My philosophy
              <span className="hero-cue-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// The projects on the grid: a `featured` one first, then those in `showFirst`, then the rest grouped by
// design challenge in the order they appear in the data, each with its first challenge.
const gridRank = (p) => {
  if (p.featured) return -1;
  const at = showFirst.indexOf(p.id);
  return at === -1 ? showFirst.length : at;
};
const gridProjects = themes
  .flatMap((t) => projects.filter((p) => themesOf(p)[0] === t.id).map((project) => ({ project, theme: t })))
  .sort((a, b) => gridRank(a.project) - gridRank(b.project));
// card images, named by a project's `cover` field and kept in src/media
const COVERS = import.meta.glob(['./media/*.{png,jpg,jpeg,webp}', './docs/ucsc.png'], { eager: true, query: '?url', import: 'default' });

// A project card: an image area, then the role and facts, title, one line and the link.
// A project with a `coverDemo` shows its still, and plays its animation while the image is pointed at (or
// the card is tabbed to). Its button plays it too, and then keeps it playing until it's stopped.
const HOVER_MS = 300; // how long the pointer rests on the image before it plays
function WorkCard({ project: p, onOpen }) {
  const [previewing, setPreviewing] = useState(false);
  const soon = p.comingSoon;
  const hoverTimer = useRef(null);
  const pinned = useRef(false); // played with the button, so leaving doesn't stop it
  const stopped = useRef(false); // stopped with the button, so hovering doesn't restart it until the pointer leaves
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const canPlay = p.coverDemo && !soon;
  const play = (delay) => {
    if (!canPlay || stopped.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setPreviewing(true), delay);
  };
  const leave = () => {
    clearTimeout(hoverTimer.current);
    stopped.current = false;
    if (!pinned.current) setPreviewing(false);
  };
  const toggle = () => {
    clearTimeout(hoverTimer.current);
    pinned.current = !previewing;
    stopped.current = previewing;
    setPreviewing(!previewing);
  };
  // a bare file name is in src/media; a path (e.g. docs/ucsc.png) is from src
  const cover = p.cover && COVERS[p.cover.includes('/') ? `./${p.cover}` : `./media/${p.cover}`];

  return (
    <article className={`work-card ${soon ? 'is-soon' : 'is-link'} ${p.featured ? 'is-featured' : ''}`}>
      {/* clicking the image (but not its button) opens the case study, like the rest of the card */}
      <div
        className="work-cover"
        onClick={soon ? undefined : onOpen}
        onPointerEnter={(e) => e.pointerType === 'mouse' && play(HOVER_MS)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
      >
        {p.coverDemo ? (
          // the demo's first frame, played from there once Preview is pressed
          <CoverDemo project={p} playing={previewing} />
        ) : cover ? (
          <img src={cover} alt="" loading="lazy" />
        ) : (
          !p.coverBlank && <span className="work-cover-label" aria-hidden="true">{p.short}</span>
        )}
        {p.coverDemo && !soon && (
          <button
            type="button"
            className={`work-preview ${previewing ? 'is-on' : ''}`}
            aria-pressed={previewing}
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
          >
            {previewing ? (
              <>
                <span className="work-preview-icon" aria-hidden="true">■</span>Stop preview
              </>
            ) : (
              <>
                <span className="work-preview-icon" aria-hidden="true">▶</span>Preview mockup
              </>
            )}
          </button>
        )}
      </div>

      {/* the card's text, as one button that opens the case study (plain text while it's coming soon) */}
      {(() => {
        const Body = soon ? 'div' : 'button';
        return (
          <Body
            className="work-body"
            {...(soon
              ? {}
              : {
                  type: 'button',
                  onClick: onOpen,
                  onFocus: (e) => e.currentTarget.matches(':focus-visible') && play(0),
                  onBlur: leave,
                })}
          >
            {p.featured && <span className="work-pin">Featured case study</span>}
            {/* the top line: the role, then the facts (year · how far it got, left off while coming soon · where) */}
            <span className="work-meta">
              {p.ownership && (
                <span className={`work-theme is-${p.ownership}`}>
                  {{ owned: 'Owned', contributed: 'Contributed', 'co-owned': 'Co-Host & Production Manager' }[p.ownership]}
                </span>
              )}
              {[p.year, !p.featured && p.status !== 'soon' && statusById[p.status]?.label, p.place].filter(Boolean).map((fact) => (
                <span key={fact} className="work-fact">{fact}</span>
              ))}
            </span>
            <span className="work-title">{p.title}</span>
            {(p.subtitle || p.angle) && <span className="work-angle">{p.subtitle ?? p.angle.focus}</span>}
            {/* a featured project's main result, before and after */}
            {p.featured && p.stat && (
              <span className="work-stat">
                <span className="work-stat-figures">
                  {p.stat.from} <span aria-label="to">→</span> <strong>{p.stat.to}</strong>
                </span>
                <span className="work-stat-label">{p.stat.label}</span>
              </span>
            )}
            <span className="work-foot">
              {soon ? <span className="work-soon">Coming soon</span> : <>View case study <span aria-hidden="true">→</span></>}
            </span>
          </Body>
        );
      })()}
    </article>
  );
}

function Explorer({ onOpenProject }) {
  const featured = showStartHere
    ? featuredProjects.map((f) => ({ ...f, project: projects.find((p) => p.id === f.id) })).filter((f) => f.project)
    : [];

  return (
    <section className="explorer" id="explore">
      <div className="container">
        <header className="section-head reveal">
          <h2 className="section-title is-accent">Projects</h2>
          {/* how every project runs, in a sentence */}
          <p className="method-line">{methodLine}</p>
        </header>
        {/* the reveal sits on a wrapper: the scroll reveal adds a class to it, which React would drop on re-render */}
        <div className="reveal">
        <div className="explorer-card">
          <div className="explorer-main">
            {/* one card per project, grouped by design challenge: an image, the challenge, the title and its angle */}
            <ul className="work-grid">
              {gridProjects.map(({ project: p }) => (
                <li key={p.id} className={p.featured ? 'is-featured' : undefined}>
                  <WorkCard project={p} onOpen={() => onOpenProject(p.id)} />
                </li>
              ))}
            </ul>

            {/* a shortcut for anyone skimming: two projects to start with, and what each shows */}
            {featured.length > 0 && (
              <div className="start-here">
                <p className="start-here-title">Short on time? Start here:</p>
                <ul>
                  {featured.map((f) => (
                    <li key={f.id}>
                      <button type="button" className="start-here-link" onClick={() => onOpenProject(f.id)}>
                        {f.project.title}
                        <span aria-hidden="true"> ↗</span>
                      </button>
                      <span className="start-here-why">{f.why}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  // The contact and resume pages live at #/contact and #/resume; every other hash is a section of the home page.
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const page = { '#/contact': 'contact', '#/resume': 'resume', '#/about': 'about' }[hash] ?? 'home';

  // Start the contact page at the top; coming back, scroll to the section the link asked for.
  useEffect(() => {
    if (page !== 'home') window.scrollTo(0, 0);
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [page, hash]);

  // Light is the default theme. A visitor's own choice is remembered; index.html applies it before first paint.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme-choice', next);
    } catch {
      // storage unavailable (private mode): the choice just won't persist
    }
  };

  // Only one popup is open at a time: { type: 'about' | 'skill' | 'project', id? } or null.
  const [modal, setModal] = useState(null);
  const closeModal = useCallback(() => setModal(null), []);
  const openSkill = (id) => setModal({ type: 'skill', id });
  const openProject = (id) => setModal({ type: 'project', id });

  // Intro: 'playing' (avatar centered) → 'leaving' (gliding to the hero) → 'done'.
  // Skipped entirely for visitors who prefer reduced motion.
  const [intro, setIntro] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'playing'
  );
  const heroFigureRef = useRef(null);
  const heroHeadlineRef = useRef(null);
  const introLeave = useCallback(() => setIntro('leaving'), []);
  const introDone = useCallback(() => setIntro('done'), []);

  // Sections slide up into place as they are scrolled to. Elements marked .reveal start hidden only
  // once this has run (it adds .has-reveal to the page), so without it everything simply shows.
  // It waits for the intro to finish, so nothing is revealed behind it before anyone can see.
  useEffect(() => {
    if (page === 'home' && intro !== 'done') return undefined;
    const items = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || !items.length) return undefined;
    document.documentElement.classList.add('has-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [page, intro]);

  return (
    <>
      {page === 'home' && intro !== 'done' && (
        <IntroOverlay
          targetRef={heroFigureRef}
          headlineRef={heroHeadlineRef}
          onLeave={introLeave}
          onDone={introDone}
        />
      )}
      <Header theme={theme} onToggleTheme={toggleTheme} />
      {page === 'contact' ? (
        <main>
          <ContactPage />
        </main>
      ) : page === 'resume' ? (
        <main>
          <ResumePage />
        </main>
      ) : page === 'about' ? (
        <main>
          <AboutPage />
        </main>
      ) : (
        <main>
          <Hero
            figureRef={heroFigureRef}
            headlineRef={heroHeadlineRef}
            revealed={intro !== 'playing'}
            figureVisible={intro === 'done'}
          />
          {/* the credentials, between the hero and the projects */}
          <section className="credentials" id="education">
            <div className="container">
              <header className="section-head">
                <h2 className="section-title is-accent">Education</h2>
              </header>
              <ul className="credentials-list">
                {credentials.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </section>
          <Explorer onOpenProject={openProject} />
        </main>
      )}
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>

      {modal?.type === 'skill' && (
        <SkillModal skill={skillById[modal.id]} onClose={closeModal} onOpenProject={openProject} />
      )}

      {modal?.type === 'project' && (
        <ProjectModal
          project={projects.find((p) => p.id === modal.id)}
          onClose={closeModal}
        />
      )}
    </>
  );
}
