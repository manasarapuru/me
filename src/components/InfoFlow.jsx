import { Fragment } from 'react';

// One row of stages, with an arrow (and optionally what happens along it) between each.
function Track({ stages }) {
  return (
    <ol className="info-flow-track">
      {stages.map((stage, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <li className={`info-flow-arrow ${stage.arrow ? 'has-label' : ''}`} aria-hidden={!stage.arrow}>
              {stage.arrow && <span className="info-flow-arrow-label">{stage.arrow}</span>}
              <span className="info-flow-arrow-head" aria-hidden="true" />
            </li>
          )}
          <li className={`info-flow-stage ${stage.highlight ? 'is-highlight' : ''}`}>
            {stage.label && <span className="info-flow-group">{stage.label}</span>}
            <span className="info-flow-nodes">
              {stage.nodes.map((node) => (
                <span key={`${node.name}-${node.note}`} className={`info-flow-node ${node.source ? 'is-source' : ''}`}>
                  <span className="info-flow-name">{node.name}</span>
                  {node.note && <span className="info-flow-note">{node.note}</span>}
                </span>
              ))}
            </span>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

// A left-to-right diagram of how information moves: a question comes in, sources are checked, and an
// answer comes out. `flow` has `stages`, or `rows` (each with a `label` and its own `stages`) for
// several paths side by side; optionally a `loop` (a label for an arrow from the end back to the
// start, for work that goes back and forth) and a `caption`. Each stage has its `nodes` (a `name`,
// optionally a `note`, and `source: true` to mark an outside source), and optionally a `label` over
// them, `highlight: true` to set it apart (e.g. the part a tool now does), and an `arrow` label for
// the step that leads into it.
export default function InfoFlow({ flow }) {
  const { stages, rows, loop, caption } = flow;

  return (
    <figure className="info-flow">
      <div className="info-flow-box">
        {rows ? (
          <div className="info-flow-rows">
            {rows.map((row) => (
              <div key={row.label} className="info-flow-row">
                <span className="info-flow-row-label">{row.label}</span>
                <Track stages={row.stages} />
              </div>
            ))}
          </div>
        ) : (
          <Track stages={stages} />
        )}
        {loop && (
          <div className="info-flow-loop">
            <span>{loop}</span>
          </div>
        )}
      </div>
      {caption && <figcaption className="chat-caption">{caption}</figcaption>}
    </figure>
  );
}
