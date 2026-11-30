// A still mock of a row of search controls, with numbered markers on the parts that matter and a
// short numbered key beneath. `mock` has `fields` (each a `name` and `value`, optionally
// `autocomplete` (the suggestions shown under it), `extra: true` for a field that only appears when
// needed, and `marker`, the number of the key entry it points to), a `button` label, the `key`
// (each a `title` and `text`) and an optional `caption`.
export default function ControlsMock({ mock }) {
  return (
    <figure className="controls-mock">
      <div className="controls-mock-window" aria-hidden="true">
        <div className="controls-mock-row">
          {mock.fields.map((field) => (
            <div key={field.name} className={`controls-mock-field ${field.extra ? 'is-extra' : ''}`}>
              <span className="controls-mock-name">
                {field.name}
                {field.marker && <span className="controls-mock-marker">{field.marker}</span>}
              </span>
              <span className={`controls-mock-input ${field.autocomplete ? 'is-typing' : ''}`}>
                {field.value}
                {!field.autocomplete && <span className="controls-mock-caret">▾</span>}
              </span>
              {field.autocomplete && (
                <span className="controls-mock-suggest">
                  {field.autocomplete.map((item, i) => (
                    <span key={item} className={i === 0 ? 'is-on' : ''}>{item}</span>
                  ))}
                </span>
              )}
            </div>
          ))}
          <span className="controls-mock-button">{mock.button}</span>
        </div>
      </div>
      <ol className="controls-mock-key">
        {mock.key.map((item, i) => (
          <li key={item.title}>
            <span className="controls-mock-marker">{i + 1}</span>
            <span>
              <strong>{item.title}</strong> {item.text}
            </span>
          </li>
        ))}
      </ol>
      {mock.caption && <figcaption className="chat-caption">{mock.caption}</figcaption>}
    </figure>
  );
}
