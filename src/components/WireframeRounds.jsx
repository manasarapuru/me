import UserFlow from './UserFlow.jsx';

// images in src/media, looked up by file name
const IMAGES = import.meta.glob('../media/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });

// Rounds of wireframes in order, each a full-width sketch with a numbered key under it that matches the
// numbers drawn on the sketch. A round has a `label`, an `image` (a file name in src/media)
// with its `alt`, and a `key` (each with its `num`, `title` and `text`). `from` is a sentence on what
// led to the round (e.g. testing), shown under its label. `userFlow` names the flow (in UserFlow.jsx)
// drawn above the sketch, or on its own for a round without one.
export default function WireframeRounds({ rounds }) {
  return (
    <ol className="wf-rounds">
      {rounds.map((round) => (
        <li key={round.label} className="wf-round">
          <p className="wf-label">{round.label}</p>
          {round.from && <p className="wf-from">{round.from}</p>}
          {round.userFlow && (
            <>
              {round.image && <h5 className="wf-sub">User flow</h5>}
              <UserFlow name={round.userFlow} legend={round.legend} />
              {round.image && <h5 className="wf-sub">Wireframe</h5>}
            </>
          )}
          {round.image && (
            <div className="wf-sheet">
              {/* opens at full size, for reading the handwriting on a small screen */}
              <a href={IMAGES[`../media/${round.image}`]} target="_blank" rel="noreferrer">
                <img src={IMAGES[`../media/${round.image}`]} alt={round.alt} loading="lazy" />
              </a>
            </div>
          )}
          <ul className="wf-key" hidden={!round.key}>
            {(round.key ?? []).map((item) => (
              <li key={item.num}>
                <span className="wf-num">{item.num}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
