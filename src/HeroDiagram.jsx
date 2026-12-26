import { useState } from 'react'

const ICONS = {
  automation: <><path d="M4.2 10.2a8 8 0 0 1 13.4-3.4l2.2 2.2" /><path d="M19.8 13.8a8 8 0 0 1-13.4 3.4l-2.2-2.2" /><path d="M20 4.8V9h-4.2" /><path d="M4 19.2V15h4.2" /></>,
  server: <><rect x="3" y="4" width="18" height="6.5" rx="1.6" /><rect x="3" y="13.5" width="18" height="6.5" rx="1.6" /><path d="M6.6 7.2h.01M6.6 16.8h.01" /></>,
  computer: <><rect x="2.5" y="4.5" width="19" height="12.5" rx="2" /><path d="M12 17v3.5" /><path d="M8.8 20.5h6.4" /></>,
  office: <><path d="M3.5 20.5V5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 13.5 5v15.5" /><path d="M13.5 9.5h5A1.5 1.5 0 0 1 20 11v9.5" /><path d="M2.5 20.5h19" /><path d="M7 7.5h.01M10.4 7.5h.01M7 11.5h.01M10.4 11.5h.01M16.6 13.5h.01" /></>,
  sensor: <><path d="M3 12.5h3.8L9.4 6l4.2 12 2.4-5.5H21" /></>,
  lock: <><rect x="4.5" y="10.5" width="15" height="10" rx="2.4" /><path d="M8 10.5V7.6a4 4 0 0 1 8 0v2.9" /></>,
  agent: <><rect x="4" y="7.5" width="16" height="12" rx="3.4" /><path d="M12 7.5V4.2" /><circle cx="12" cy="3.1" r="1.3" /><path d="M9.6 13.2h.01M14.4 13.2h.01" /></>
}

// Výkres s pozicemi: box (x, y, w, h), ikona, spojnice k agentovi a odkazová bublina s číslem pozice.
// Pořadí = čísla pozic v rozpisce pod schématem.
const parts = [
  { key: 'hub', icon: 'agent', title: 'AI agent běží na vašem serveru', box: [190, 136, 100, 88], size: 40, balloon: [322, 118], leader: [290, 136], hub: true },
  { key: 'automation', icon: 'automation', title: 'Automatizace firemních procesů', box: [208, 40, 64, 60], size: 28, line: 'M240 136V100', balloon: [302, 52], leader: [272, 60] },
  { key: 'systems', icon: 'server', title: 'Napojení na interní systémy a databáze', box: [358, 80, 64, 60], size: 26, line: 'M290 160H390V140', balloon: [446, 66], leader: [422, 86] },
  { key: 'computer', icon: 'computer', title: 'Počítače zaměstnanců', box: [58, 80, 64, 60], size: 26, line: 'M190 160H90V140', balloon: [34, 66], leader: [58, 86] },
  { key: 'office', icon: 'office', title: 'Kanceláře a provozovny', box: [358, 230, 64, 60], size: 26, line: 'M290 200H390V230', balloon: [446, 314], leader: [422, 284] },
  { key: 'sensor', icon: 'sensor', title: 'Provozní data z čidel', box: [58, 230, 64, 60], size: 26, line: 'M190 200H90V230', balloon: [34, 314], leader: [58, 284] },
  { key: 'lock', icon: 'lock', title: 'Citlivé kroky čekají na vaše schválení', box: [218, 262, 44, 40], size: 20, line: 'M240 224V262', balloon: [292, 322], leader: [262, 298], lock: true }
]

function Icon({ name, cx, cy, size }) {
  const scale = size / 24
  return <g className="hd-icon" transform={`translate(${cx - size / 2} ${cy - size / 2}) scale(${scale})`}>{ICONS[name]}</g>
}

export function HeroDiagram() {
  const [active, setActive] = useState(null)
  return (
    <figure className="hero-diagram">
      <div className="hd-sheet">
        <svg viewBox="0 0 480 352" className="hd-svg" role="img"
          aria-label="Schéma: AI agent běžící na vašem serveru automatizuje firemní procesy a je napojený na interní systémy, počítače zaměstnanců, kanceláře a provozovny a na provozní data z čidel. Citlivé kroky jsou zamčené za vaším schválením.">
          <rect className="hd-boundary" x="12" y="22" width="456" height="318" />
          <text className="hd-boundary-label" x="20" y="15">VAŠE SÍŤ</text>
          {parts.map((part, index) => part.line && <path key={`${part.key}-line`} className={`hd-line${active === index ? ' is-active' : ''}`} d={part.line} />)}
          {parts.map((part, index) => {
            const [x, y, w, h] = part.box
            const [bx, by] = part.balloon
            const [lx, ly] = part.leader
            const len = Math.hypot(bx - lx, by - ly)
            return (
              <g key={part.key} className={`hd-part${part.hub ? ' hd-hub' : ''}${part.lock ? ' hd-lock' : ''}${active === index ? ' is-active' : ''}`}
                onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}>
                <title>{part.title}</title>
                <rect className="hd-box" x={x} y={y} width={w} height={h} />
                <Icon name={part.icon} cx={x + w / 2} cy={y + h / 2} size={part.size} />
                <line className="hd-leader" x1={lx} y1={ly} x2={bx - ((bx - lx) / len) * 10} y2={by - ((by - ly) / len) * 10} />
                <circle className="hd-dot" cx={lx} cy={ly} r="1.8" />
                <circle className="hd-balloon" cx={bx} cy={by} r="10" />
                <text className="hd-balloon-no" x={bx} y={by + 3.6} textAnchor="middle">{index + 1}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <table className="parts-list">
        <thead><tr><th scope="col">Poz.</th><th scope="col">Název</th></tr></thead>
        <tbody>{parts.map((part, index) => <tr key={part.key} className={active === index ? 'is-active' : ''} onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}><td>{index + 1}</td><td>{part.title}</td></tr>)}</tbody>
      </table>
    </figure>
  )
}
