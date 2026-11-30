import { useLayoutEffect, useRef, useState } from 'react';
import ToolDemo from './ToolDemo.jsx';
import ExplorerDemo from './ExplorerDemo.jsx';
import FilesDemo from './FilesDemo.jsx';
import ChatDemo from './ChatDemo.jsx';

const PAD = 0.07; // the space left around a demo, as a share of the card's image area

// The demos a card can show, each with the width it is laid out at before being shrunk to fit.
const KINDS = {
  tool: { width: 720, render: (demo, paused) => <ToolDemo demo={demo} paused={paused} /> },
  explorer: { width: 760, render: (demo, paused) => <ExplorerDemo demo={demo} paused={paused} /> },
  // held with every file open and the researcher's first question showing
  files: { width: 720, render: (demo, paused) => <FilesDemo demo={demo} paused={paused} stillOnQuestion /> },
  // held on the first question and its answer
  chat: { width: 640, render: (demo, paused) => <ChatDemo chat={demo} paused={paused} stillAt={2} /> },
  // a live site, framed like a browser window; it can't be clicked on the card
  embed: {
    width: 1280,
    pad: 0,
    render: (demo) => (
      <iframe className="cover-embed" src={demo.url} title={demo.title} loading="lazy" tabIndex={-1} />
    ),
  },
};

// Find the first block of the given kind in a project's case study, however deeply it is nested.
function findDemo(node, kind) {
  if (!node || typeof node !== 'object') return null;
  if (!Array.isArray(node) && node[kind]) return node[kind];
  for (const value of Object.values(node)) {
    const found = findDemo(value, kind);
    if (found) return found;
  }
  return null;
}

// A case study's own demo (named by the project's `coverDemo`), laid out at full size and scaled down
// to sit centred in its card's image area. It holds on its first frame until `playing`; stopping it
// starts it over from that frame.
export default function CoverDemo({ project, playing = true }) {
  const kind = KINDS[project.coverDemo];
  const demo = kind && findDemo(project.details, project.coverDemo);
  const boxRef = useRef(null);
  const innerRef = useRef(null);
  const [fit, setFit] = useState({ scale: 0, x: 0, y: 0 });

  useLayoutEffect(() => {
    if (!demo) return undefined;
    const pad = kind.pad ?? PAD;
    const measure = () => {
      const box = boxRef.current;
      const inner = innerRef.current;
      if (!box || !inner) return;
      const w = box.clientWidth;
      const h = box.clientHeight;
      const naturalH = inner.offsetHeight;
      // a live site fills the area from the top; a demo is fitted whole and centred
      const scale = kind.pad === 0 ? w / kind.width : Math.min((w * (1 - 2 * pad)) / kind.width, (h * (1 - 2 * pad)) / naturalH);
      setFit({ scale, x: (w - kind.width * scale) / 2, y: kind.pad === 0 ? 0 : (h - naturalH * scale) / 2 });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(boxRef.current);
    observer.observe(innerRef.current);
    return () => observer.disconnect();
  }, [demo, kind]);

  if (!demo) return null;

  return (
    <div className={`cover-demo is-${project.coverDemo} ${playing ? '' : 'is-still'}`} ref={boxRef}>
      <div
        className="cover-demo-inner"
        ref={innerRef}
        style={{
          width: kind.width,
          transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale})`,
          visibility: fit.scale ? 'visible' : 'hidden',
        }}
      >
        <div key={playing ? 'playing' : 'still'}>{kind.render(demo, !playing)}</div>
      </div>
    </div>
  );
}
