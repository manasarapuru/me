import { philosophy } from '../data.js';

// The Design philosophy: its text, in a panel.
export default function Philosophy() {
  return (
    <section className="story philosophy" id="philosophy">
      <div className="container">
        <header className="section-head reveal">
          <h2 className="section-subtitle">Design philosophy</h2>
        </header>
        {/* the reveal sits on a wrapper: the scroll reveal adds a class to it, which React would drop on re-render */}
        <div className="reveal">
          <div className="story-grid is-text-only">
            <div className="philosophy-text">
              <h3 className="slide-title">{philosophy.title}</h3>
              <p className="slide-body">{philosophy.intro}</p>
              <p className="philosophy-pull">{philosophy.pull}</p>
              {philosophy.body.map((para) => (
                <p key={para} className="slide-body">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
