const points = [
  { x: 123, y: 241, label: "LEARN", dx: 10, dy: 26 },
  { x: 215, y: 187, label: "EARN", dx: 12, dy: 24 },
  { x: 312, y: 100, label: "LEAD", dx: 12, dy: 22 },
]

export function CurveGraph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-labelledby="curve-title"
      className={`h-auto w-full ${className}`}
    >
      <title id="curve-title">An upward curve plotted on graph paper, rising through Learn, Earn, and Lead.</title>
      <line x1="30" y1="270" x2="385" y2="270" stroke="var(--navy)" strokeWidth="2" />
      <line x1="30" y1="270" x2="30" y2="20" stroke="var(--navy)" strokeWidth="2" />
      {[90, 150, 210, 270, 330].map((x) => (
        <line key={x} x1={x} y1="266" x2={x} y2="274" stroke="var(--navy)" strokeWidth="1.5" />
      ))}
      {[210, 150, 90].map((y) => (
        <line key={y} x1="26" y1={y} x2="34" y2={y} stroke="var(--navy)" strokeWidth="1.5" />
      ))}
      <path
        d="M30 260 C140 255 220 200 360 50"
        fill="none"
        stroke="var(--sky)"
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.25"
      />
      <path
        d="M30 260 C140 255 220 200 360 50"
        fill="none"
        stroke="var(--blue)"
        strokeWidth="5"
        strokeLinecap="round"
        pathLength={1}
        className="animate-draw-curve"
      />
      <g transform="translate(360 50) rotate(-47)">
        <polygon points="-4,-15 26,0 -4,15 4,0" fill="var(--gold)" stroke="var(--navy)" strokeWidth="1.5" />
      </g>
      {points.map((p, i) => (
        <g key={p.label} className="animate-rise-in" style={{ animationDelay: `${0.6 + i * 0.3}s` }}>
          <circle cx={p.x} cy={p.y} r="8" fill="var(--white)" stroke="var(--navy)" strokeWidth="3" />
          <text
            x={p.x + p.dx}
            y={p.y + p.dy}
            fill="var(--navy)"
            style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, letterSpacing: "0.08em" }}
          >
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  )
}
