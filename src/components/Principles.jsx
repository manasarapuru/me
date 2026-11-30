import { useEffect, useRef, useState } from 'react';
import { principles } from '../data.js';
import PrincipleArt from './PrincipleArt.jsx';

const pad = (n) => String(n).padStart(2, '0');

// The Design principles, read by scrolling: the list of principles stays pinned on the left while each
// principle on the right comes into focus as it reaches the middle of the screen.
export default function Principles() {
  const [active, setActive] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    // a principle counts as in focus while it crosses the middle band of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (i) => itemRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <section className="principles" id="principles">
      <div className="container">
        <header className="section-head reveal">
          <h2 className="section-subtitle">Design principles</h2>
        </header>
        <div className="principles-layout">
          {/* the pinned index: one entry per principle, the one in focus highlighted */}
          <nav className="principles-index" aria-label="Design principles">
            <ol>
              {principles.map((p, i) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className={`principles-index-link ${i === active ? 'is-active' : ''}`}
                    aria-current={i === active}
                    onClick={() => scrollTo(i)}
                  >
                    <span className="principles-index-num">{pad(i + 1)}</span>
                    {p.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <ol className="principles-list">
            {principles.map((p, i) => (
              <li
                key={p.id}
                ref={(el) => (itemRefs.current[i] = el)}
                data-index={i}
                className={`principle ${i === active ? 'is-active' : ''}`}
              >
                <div className="principle-copy">
                  <span className="principle-num">{pad(i + 1)}</span>
                  <h3 className="principle-title">{p.title}</h3>
                  <p className="principle-text">{p.text}</p>
                  <p className="principle-label">Considerations</p>
                  <ul className="principle-tags">
                    {p.considerations.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="principle-visual">
                  <PrincipleArt id={p.id} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
