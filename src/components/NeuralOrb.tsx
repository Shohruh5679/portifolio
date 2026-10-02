// Deterministic SVG geometry: no network requests, WebGL or animation dependency.
const points = Array.from({ length: 135 }, (_, i) => {
  const y = 1 - (i / 134) * 2
  const radius = Math.sqrt(1 - y * y)
  const angle = i * Math.PI * (3 - Math.sqrt(5))
  const x = Math.cos(angle) * radius
  const z = Math.sin(angle) * radius
  return { x: 250 + x * 166 + z * 29, y: 250 + y * 174, z }
})

const edges = points.flatMap((point, i) =>
  points
    .slice(i + 1)
    .map((other, j) => ({
      a: point,
      b: other,
      key: `${i}-${i + j + 1}`,
      distance: Math.hypot(point.x - other.x, point.y - other.y),
    }))
    .filter((edge) => edge.distance < 51 && edge.distance > 19),
)

export default function NeuralOrb({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`neural-orb ${compact ? 'compact-orb' : ''}`}
      aria-hidden="true"
    >
      <div className="orb-aura" />
      <svg viewBox="0 0 500 500" className="orb-svg">
        <defs>
          <radialGradient id={compact ? 'core-small' : 'core'}>
            <stop offset="0%" stopColor="#c7b8ff" stopOpacity=".15" />
            <stop offset="80%" stopColor="#7261ce" stopOpacity=".025" />
            <stop offset="100%" stopColor="#7261ce" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id={compact ? 'network-small' : 'network'}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#78c8ee" />
            <stop offset=".5" stopColor="#aaa0f3" />
            <stop offset="1" stopColor="#67509c" />
          </linearGradient>
        </defs>
        <circle
          cx="250"
          cy="250"
          r="187"
          fill={`url(#${compact ? 'core-small' : 'core'})`}
        />
        <g className="orb-rings" fill="none" stroke="#a19adb">
          <ellipse
            cx="250"
            cy="250"
            rx="227"
            ry="90"
            transform="rotate(-32 250 250)"
            strokeOpacity=".15"
          />
          <ellipse
            cx="250"
            cy="250"
            rx="210"
            ry="118"
            transform="rotate(47 250 250)"
            strokeOpacity=".12"
          />
          <circle
            cx="250"
            cy="250"
            r="203"
            strokeOpacity=".06"
            strokeDasharray="2 9"
          />
        </g>
        <g
          className="orb-mesh"
          stroke={`url(#${compact ? 'network-small' : 'network'})`}
          strokeWidth=".65"
        >
          {edges.map((edge) => (
            <line
              key={edge.key}
              x1={edge.a.x}
              y1={edge.a.y}
              x2={edge.b.x}
              y2={edge.b.y}
              opacity={0.1 + (edge.a.z + 1) * 0.16}
            />
          ))}
        </g>
        {points.map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r={point.z > 0.4 ? 1.9 : 1.15}
            fill={i % 5 === 0 ? '#c8bdff' : '#a0bcdf'}
            opacity={0.25 + (point.z + 1) * 0.32}
            className={i % 11 === 0 ? 'pulse-node' : ''}
            style={{ animationDelay: `${i % 7}s` }}
          />
        ))}
        <circle cx="62" cy="288" r="3" fill="#9f95ed" className="orbit-point" />
        <circle cx="407" cy="113" r="2" fill="#92cee6" />
        <circle cx="414" cy="372" r="3" fill="#a896e2" />
      </svg>
      {!compact && (
        <>
          <div className="orb-label orb-label-top">
            <span className="status-dot" />
            INTELLIGENCE IN PROGRESS
          </div>
          <div className="orb-tag orb-tag-code">
            <span className="code-color">def</span> build_future():
            <br />
            <span className="code-indent">
              <span className="code-color">return</span> curiosity + code
            </span>
          </div>
          <div className="orb-label orb-label-bottom">
            <span className="orb-cross">+</span> ALWAYS LEARNING. ALWAYS
            BUILDING.
          </div>
        </>
      )}
    </div>
  )
}
