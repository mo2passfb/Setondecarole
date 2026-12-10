/* Small flat illustrations, in the style of the intro, reused as ornaments. */

export function SproutMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden focusable="false">
      <path d="M4 34 Q20 30 36 34 L36 38 L4 38 Z" fill="#B5603A" />
      <path d="M20 34 C19 27 21 22 20 16" stroke="#2E6B3A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M20 23 Q12 12 4 16 Q11 25 20 23 Z" fill="#448B2F" />
      <path d="M20 19 Q27 7 36 9 Q31 20 20 19 Z" fill="#C4CF09" />
    </svg>
  );
}

/* Social marks: bold, expressive strokes that echo the hand-drawn branding. */

export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path
        d="M14.6 2.4c.5 2.9 2.3 4.7 5.4 5v3.2c-2 0-3.8-.6-5.4-1.7v6.6c0 4.7-3.4 7.5-7 7.5A6.7 6.7 0 0 1 1 16.3c0-3.9 3.1-6.9 7.2-6.6v3.4c-1.9-.3-3.7.9-3.7 3 0 1.8 1.4 3.2 3.2 3.2 2 0 3.5-1.5 3.5-3.7V2.4h3.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path
        d="M4.2 3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM2.4 9.2h3.6V21H2.4V9.2Zm6.2 0h3.4v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V21h-3.6v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H8.6V9.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <path
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LeafBullet({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden focusable="false">
      <path d="M3 17 Q3 5 17 3 Q16 15 3 17 Z" fill="currentColor" />
      <path d="M4 16 Q9 10 14 6" stroke="#2E6B3A" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

/** A strip of furrows with a few sprouts: section divider. */
export function FurrowDivider({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
      focusable="false"
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d="M0 30 Q360 6 720 26 T1440 22 L1440 90 L0 90 Z" fill="#B5603A" />
      <path d="M0 48 Q360 30 720 46 T1440 42" stroke="#9A4B2B" strokeWidth="7" fill="none" />
      <path d="M0 68 Q360 52 720 66 T1440 62" stroke="#9A4B2B" strokeWidth="8" fill="none" />
      <path d="M0 40 Q360 22 720 38 T1440 34" stroke="#CD7A50" strokeWidth="2" fill="none" />
      {[120, 330, 520, 910, 1130, 1320].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 26 : 22})`}>
          <path d="M0 4 Q-1 -6 0 -12" stroke="#2E6B3A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M0 -6 Q-8 -14 -14 -10 Q-8 -3 0 -6 Z" fill="#448B2F" />
          <path d="M0 -9 Q7 -18 14 -15 Q9 -7 0 -9 Z" fill="#6FB04A" />
        </g>
      ))}
    </svg>
  );
}

export function BasketMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden focusable="false">
      <path d="M22 42 Q24 6 60 6 Q96 6 98 42" stroke="#9A6A2E" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="42" rx="48" ry="11" fill="#7E5424" />
      <circle cx="44" cy="36" r="10" fill="#D8392B" />
      <circle cx="64" cy="33" r="10" fill="#E2502F" />
      <path d="M74 26 C80 32 82 42 78 48 C72 42 70 32 74 26 Z" fill="#7BAE3C" />
      <path d="M12 42 Q60 58 108 42 Q102 76 90 82 L30 82 Q18 76 12 42 Z" fill="#C9964F" />
      <g stroke="#A77432" strokeWidth="2" fill="none">
        <path d="M16 56 Q60 70 104 56" />
        <path d="M22 70 Q60 82 98 70" />
      </g>
    </svg>
  );
}

/** Drip line with falling drops (CSS-animated, respects reduced motion). */
export function DripLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={className} aria-hidden focusable="false">
      <path d="M0 30 L400 30" stroke="#F7F2E8" strokeOpacity=".45" strokeWidth="6" strokeLinecap="round" />
      {[60, 160, 260, 360].map((x, i) => (
        <g key={x}>
          <rect x={x - 4} y={30} width={8} height={8} rx={2} fill="#F7F2E8" fillOpacity=".6" />
          <path
            className="drip"
            style={{ animationDelay: `${i * 0.45}s` }}
            d={`M ${x} 44 Q ${x + 5} 52 ${x} 56 Q ${x - 5} 52 ${x} 44 Z`}
            fill="#8FCBEB"
          />
          <path d={`M ${x - 22} 104 Q ${x - 6} 96 ${x} 104 Q ${x + 8} 96 ${x + 22} 104`} stroke="#C4CF09" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M ${x} 104 Q ${x - 2} 90 ${x + 1} 80`} stroke="#C4CF09" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d={`M ${x} 90 Q ${x - 12} 80 ${x - 16} 86 Q ${x - 8} 94 ${x} 90 Z`} fill="#C4CF09" />
          <path d={`M ${x + 1} 86 Q ${x + 12} 76 ${x + 17} 82 Q ${x + 9} 90 ${x + 1} 86 Z`} fill="#C4CF09" />
        </g>
      ))}
    </svg>
  );
}
