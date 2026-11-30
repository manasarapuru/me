// A small line illustration for each design principle, drawn in a 200x160 space. Colours come from the
// theme (see .pa-* in styles.css), and each moves a little when its principle comes into focus.

// a person: head and shoulders, centred on x, standing on y
const Person = ({ x, y, className = 'pa-line' }) => (
  <g className={className}>
    <circle cx={x} cy={y - 20} r="7" />
    <path d={`M${x - 12} ${y} q12 -18 24 0`} />
  </g>
);

const ART = {
  // Expand access: a capability (code) reaching out to several people
  access: (
    <>
      <rect className="pa-tint pa-line" x="18" y="52" width="66" height="54" rx="9" />
      <path className="pa-accent-line" d="M42 71 l-9 8 9 8 M60 71 l9 8 -9 8 M55 67 l-8 24" />
      <path className="pa-flow" d="M86 72 C110 72 118 34 140 34" />
      <path className="pa-flow" d="M86 79 H140" />
      <path className="pa-flow" d="M86 86 C110 86 118 124 140 124" />
      <Person x={162} y={52} />
      <Person x={162} y={97} />
      <Person x={162} y={142} />
    </>
  ),

  // Organize for understanding: information arranged into a clear hierarchy
  understanding: (
    <>
      <path className="pa-soft" d="M100 38 V56 M40 56 H160 M40 56 V74 M100 56 V74 M160 56 V74" />
      <path className="pa-soft" d="M40 96 V108 M26 108 H54 M26 108 V118 M54 108 V118 M100 96 V118 M160 96 V108 M146 108 H174 M146 108 V118 M174 108 V118" />
      <rect className="pa-accent" x="80" y="16" width="40" height="22" rx="6" />
      <g className="pa-tier-1">
        <rect className="pa-tint pa-line" x="22" y="74" width="36" height="22" rx="6" />
        <rect className="pa-tint pa-line" x="82" y="74" width="36" height="22" rx="6" />
        <rect className="pa-tint pa-line" x="142" y="74" width="36" height="22" rx="6" />
      </g>
      <g className="pa-tier-2">
        <circle className="pa-dot" cx="26" cy="126" r="8" />
        <circle className="pa-dot" cx="54" cy="126" r="8" />
        <circle className="pa-dot" cx="100" cy="126" r="8" />
        <circle className="pa-dot" cx="146" cy="126" r="8" />
        <circle className="pa-dot" cx="174" cy="126" r="8" />
      </g>
    </>
  ),

  // Design around mental models: the layout in someone's head matches the one on screen
  'mental-models': (
    <>
      <path
        className="pa-line"
        d="M44 146 V124 C24 116 18 100 18 82 C18 52 40 32 66 32 C92 32 110 50 110 76 L120 92 H110 V106 C110 114 104 118 96 118 H84 V146"
      />
      <g className="pa-think">
        <rect className="pa-tint pa-accent-line" x="40" y="58" width="48" height="36" rx="5" />
        <path className="pa-accent-line" d="M40 68 H88 M56 68 V94" />
      </g>
      <path className="pa-flow" d="M118 76 H134" />
      <rect className="pa-line" x="136" y="46" width="56" height="62" rx="6" />
      <path className="pa-line" d="M152 108 V122 M176 108 V122 M146 124 H182" />
      <g className="pa-screen">
        <rect className="pa-tint pa-accent-line" x="142" y="56" width="44" height="42" rx="4" />
        <path className="pa-accent-line" d="M142 67 H186 M157 67 V98" />
      </g>
    </>
  ),

  // Preserve depth: a simple front layer, with the detail kept in the layers behind it
  depth: (
    <>
      <g className="pa-layer pa-layer-3">
        <rect className="pa-fill pa-soft" x="44" y="36" width="112" height="76" rx="9" />
        <path className="pa-soft" d="M58 52 H120 M58 64 H140 M58 76 H110" />
      </g>
      <g className="pa-layer pa-layer-2">
        <rect className="pa-fill pa-soft" x="44" y="36" width="112" height="76" rx="9" />
        <path className="pa-soft" d="M58 52 H130 M58 64 H100" />
      </g>
      <g className="pa-layer pa-layer-1">
        <rect className="pa-fill pa-line" x="44" y="36" width="112" height="76" rx="9" />
        <path className="pa-line" d="M58 56 H118" />
        <rect className="pa-accent" x="58" y="80" width="40" height="16" rx="8" />
      </g>
    </>
  ),

  // Build for what lasts: modular blocks on a solid foundation
  lasts: (
    <>
      <rect className="pa-ink" x="22" y="134" width="156" height="10" rx="3" />
      <g className="pa-row-1">
        <rect className="pa-tint pa-line" x="30" y="100" width="44" height="30" rx="5" />
        <rect className="pa-tint pa-line" x="78" y="100" width="44" height="30" rx="5" />
        <rect className="pa-tint pa-line" x="126" y="100" width="44" height="30" rx="5" />
      </g>
      <g className="pa-row-2">
        <rect className="pa-tint pa-line" x="54" y="66" width="44" height="30" rx="5" />
        <rect className="pa-tint pa-line" x="102" y="66" width="44" height="30" rx="5" />
      </g>
      <g className="pa-row-3">
        <rect className="pa-accent" x="78" y="32" width="44" height="30" rx="5" />
      </g>
    </>
  ),
};

export default function PrincipleArt({ id }) {
  if (!ART[id]) return null;
  return (
    <svg className={`principle-art pa-${id}`} viewBox="0 0 200 160" aria-hidden="true">
      {ART[id]}
    </svg>
  );
}
