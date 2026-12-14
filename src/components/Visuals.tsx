const hosts = [
  { x: 200, y: 34, ip: '10.20.0.1', svc: 'gateway' },
  { x: 332, y: 70, ip: '10.20.0.8', svc: 'http :80' },
  { x: 352, y: 176, ip: '10.20.0.12', svc: 'pgsql :5432', flag: true },
  { x: 246, y: 232, ip: '10.20.0.21', svc: 'smb :445' },
  { x: 100, y: 222, ip: '10.20.0.30', svc: 'mysql :3306', flag: true },
  { x: 46, y: 132, ip: '10.20.0.2', svc: 'dns :53' },
  { x: 82, y: 54, ip: '10.20.0.5', svc: 'ssh :22' },
]

/** Animated network map: a radar sweep discovers hosts in an allowlisted range. */
export function NetworkMap() {
  const cx = 200
  const cy = 136
  return (
    <svg className="viz viz-net" viewBox="0 0 400 270" role="img" aria-label="Illustration of a network map: a scanner discovers seven lab hosts, two flagged with known CVEs">
      <defs>
        <radialGradient id="sweep" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${cx} ${cy}) scale(150)`}>
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[50, 95, 140].map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} className="ring" />
      ))}
      <g className="sweep" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M${cx} ${cy} L${cx + 150} ${cy} A150 150 0 0 0 ${cx + 150 * Math.cos(-0.7)} ${cy + 150 * Math.sin(-0.7)} Z`} fill="url(#sweep)" />
      </g>
      {hosts.map((h, i) => (
        <line key={'l' + i} x1={cx} y1={cy} x2={h.x} y2={h.y} className="link" style={{ animationDelay: `${0.6 + i * 0.5}s` }} />
      ))}
      {hosts.map((h, i) => (
        <g key={h.ip} className={'host' + (h.flag ? ' flag' : '')} style={{ animationDelay: `${0.6 + i * 0.5}s` }}>
          <circle cx={h.x} cy={h.y} r="9" className="halo" />
          <circle cx={h.x} cy={h.y} r="4.5" className="dot" />
          <text x={h.x} y={h.y + (h.y > cy ? 22 : -24)} textAnchor="middle" className="ip">{h.ip}</text>
          <text x={h.x} y={h.y + (h.y > cy ? 32 : -14)} textAnchor="middle" className="svc">{h.svc}</text>
        </g>
      ))}
      <rect x={cx - 26} y={cy - 12} width="52" height="24" rx="4" className="core" />
      <text x={cx} y={cy + 4} textAnchor="middle" className="core-t">scope ✓</text>
    </svg>
  )
}

const sources = ['android', 'disk', 'memory', 'pcap']

/** Evidence pipeline: four sources flow into one artifact database, then into cited AI claims. */
export function ForensicsFlow() {
  return (
    <svg className="viz viz-for" viewBox="0 0 400 270" role="img" aria-label="Illustration of the evidence pipeline: Android, disk, memory and network evidence flow into one artifact database, then into AI claims that cite artifact IDs">
      {sources.map((s, i) => {
        const y = 40 + i * 58
        return (
          <g key={s}>
            <rect x="14" y={y - 15} width="86" height="30" rx="5" className="src" />
            <text x="57" y={y + 4} textAnchor="middle" className="src-t">{s}</text>
            <path d={`M100 ${y} C 140 ${y}, 140 135, 168 135`} className="flow" style={{ animationDelay: `${i * 0.3}s` }} />
          </g>
        )
      })}
      <g className="db">
        <ellipse cx="208" cy="104" rx="40" ry="11" />
        <path d="M168 104 v62 a40 11 0 0 0 80 0 v-62" />
        <ellipse cx="208" cy="135" rx="40" ry="11" className="mid" />
      </g>
      <text x="208" y="192" textAnchor="middle" className="cap">artifact db</text>
      <text x="208" y="206" textAnchor="middle" className="cap dim">sha-256 ✓ custody ✓</text>
      <path d="M248 135 L 282 135" className="flow" />
      <g className="claims">
        {[
          { y: 72, t: 'observation', id: '#a1042' },
          { y: 126, t: 'inference', id: '#a0877' },
          { y: 180, t: 'hypothesis', id: '#a1311' },
        ].map((c, i) => (
          <g key={c.t} style={{ animationDelay: `${0.8 + i * 0.5}s` }} className="claim">
            <rect x="284" y={c.y - 4} width="104" height="30" rx="5" />
            <text x="292" y={c.y + 9} className="claim-t">{c.t}</text>
            <text x="292" y={c.y + 20} className="claim-id">cites {c.id} ✓</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
