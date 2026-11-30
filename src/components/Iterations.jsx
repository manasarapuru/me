import { parseEmphasis } from '../text.js';
import InfoFlow from './InfoFlow.jsx';

const renderText = (text) =>
  parseEmphasis(text).map((piece, i) => (piece.strong ? <strong key={i}>{piece.text}</strong> : piece.text));

// Wireframes and screenshots for iterations, kept in src/media or src/docs and named by file.
const IMAGES = import.meta.glob(['../media/*.{png,jpg,jpeg,webp}', '../docs/*.{png,jpg,jpeg,webp}'], {
  eager: true,
  query: '?url',
  import: 'default',
});
const findImage = (name) => name && (IMAGES[`../media/${name}`] ?? IMAGES[`../docs/${name}`]);

// A design's iterations in order, each with its image (a wireframe or screenshot) beside what changed
// and why. Each iteration has a `label` (e.g. "Iteration 1"), a `title`, `text` and optionally an
// `image` (a file name in src/media or src/docs) with `alt` text; without one, a placeholder holds its place.
export default function Iterations({ iterations }) {
  return (
    <ol className="iterations">
      {iterations.map((it, i) => {
        const src = findImage(it.image);
        return (
          <li key={it.label} className={`iteration ${i === iterations.length - 1 ? 'is-final' : ''}`}>
            <div className="iteration-image">
              {src ? (
                <img src={src} alt={it.alt ?? `${it.label}: ${it.title}`} loading="lazy" />
              ) : (
                <span className="iteration-placeholder">Wireframe to come</span>
              )}
            </div>
            <div className="iteration-copy">
              <span className="iteration-label">{it.label}</span>
              <h5 className="iteration-title">{it.title}</h5>
              {[].concat(it.text).map((text) => (
                <p key={text}>{renderText(text)}</p>
              ))}
            </div>
            {/* how the iteration flowed, under its image and text */}
            {it.flow && (
              <div className="iteration-flow">
                <InfoFlow flow={it.flow} />
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
