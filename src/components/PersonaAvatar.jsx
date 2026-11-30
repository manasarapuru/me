import { useId } from 'react';

// A small illustrated head-and-shoulders portrait for a persona card, in the persona's colour.
// `look` has `skin` and `hair` (colours) and `style`: short | buzz | curly | long | bun | headscarf
// (for a headscarf, `hair` is the scarf's colour). Optionally `glasses`, `beard` and `earrings`.
export default function PersonaAvatar({ look }) {
  const clip = `persona-clip-${useId().replace(/:/g, '')}`;
  const { skin, hair, style = 'short', glasses, beard, earrings } = look;
  const scarf = style === 'headscarf';

  return (
    <svg className="persona-avatar is-drawn" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <circle cx="20" cy="20" r="20" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <circle cx="20" cy="20" r="20" className="persona-avatar-bg" />

        {/* what sits behind the head */}
        {style === 'long' && <path d="M11.5 17 C11.5 8.5 28.5 8.5 28.5 17 L29.5 31 C25.5 33 14.5 33 10.5 31 Z" fill={hair} />}
        {style === 'bun' && <circle cx="20" cy="7.4" r="3.8" fill={hair} />}
        {style === 'curly' &&
          [[13, 12, 4.2], [17, 8.6, 4.4], [23, 8.6, 4.4], [27, 12, 4.2], [11.6, 17, 3.4], [28.4, 17, 3.4], [20, 7.6, 4.2]].map(
            ([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={hair} />
          )}
        {scarf && <path d="M10.5 18 C10.5 6.5 29.5 6.5 29.5 18 C29.5 25 27 29 33 33 L7 33 C13 29 10.5 25 10.5 18 Z" fill={hair} />}

        {/* shoulders, in the persona's colour */}
        <path d="M5.5 40 C6.5 31 12.5 28 20 28 C27.5 28 33.5 31 34.5 40 Z" className="persona-avatar-shirt" />
        {!scarf && <rect x="17" y="22" width="6" height="7" rx="2" fill={skin} />}
        <ellipse cx="20" cy="17.5" rx={scarf ? 6.2 : 7} ry={scarf ? 7.4 : 8} fill={skin} />
        {earrings && !scarf && (
          <>
            <circle cx="13" cy="21" r="1" className="persona-avatar-gold" />
            <circle cx="27" cy="21" r="1" className="persona-avatar-gold" />
          </>
        )}

        {/* hair over the top of the head */}
        {(style === 'short' || style === 'long' || style === 'bun') && (
          <path d="M12.6 16.5 C12 9.5 16 8 20 8 C24.5 8 28 10 27.4 16.5 C26 13 23 12 20 12.3 C17 12 14 13 12.6 16.5 Z" fill={hair} />
        )}
        {style === 'short' && <path d="M12.6 16.5 C13.5 11.5 18 10 23 11 C20 11.5 17 13 15.5 16 Z" fill={hair} />}
        {style === 'buzz' && <path d="M13 15 C13 10.5 16.5 9.3 20 9.3 C23.5 9.3 27 10.5 27 15 C24.5 12.6 15.5 12.6 13 15 Z" fill={hair} />}
        {style === 'curly' && <path d="M12.8 15.5 C13.5 10.5 26.5 10.5 27.2 15.5 C24 12.5 16 12.5 12.8 15.5 Z" fill={hair} />}
        {scarf && <path d="M13.3 13.5 C15 9.2 25 9.2 26.7 13.5 C23.5 11.5 16.5 11.5 13.3 13.5 Z" fill={hair} className="persona-avatar-fold" />}

        {beard && <path d="M13.4 19 C13.8 25 16.5 26.2 20 26.2 C23.5 26.2 26.2 25 26.6 19 C25 22.4 22.5 23.3 20 23.3 C17.5 23.3 15 22.4 13.4 19 Z" fill={hair} />}

        {/* face */}
        <circle cx="17.3" cy="18" r="0.85" className="persona-avatar-ink" />
        <circle cx="22.7" cy="18" r="0.85" className="persona-avatar-ink" />
        <path d="M18.2 21.6 Q20 22.9 21.8 21.6" className="persona-avatar-line" />
        {glasses && (
          <g className="persona-avatar-line">
            <rect x="14.8" y="16.2" width="4.6" height="3.6" rx="1.2" />
            <rect x="20.6" y="16.2" width="4.6" height="3.6" rx="1.2" />
            <path d="M19.4 17.6 H20.6" />
          </g>
        )}
      </g>
    </svg>
  );
}
