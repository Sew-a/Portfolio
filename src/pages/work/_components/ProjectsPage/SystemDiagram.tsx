import { SYSTEM_DIAGRAM } from "./constants";

/** How the apps on this page fit together, drawn in SVG so it follows the theme. */
export default function SystemDiagram() {
  return (
    <svg className="system-diagram" viewBox="0 0 480 448" role="img" aria-label={SYSTEM_DIAGRAM.summary}>
      <defs>
        <marker id="system-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10Z" className="system-diagram__head" />
        </marker>
      </defs>

      {SYSTEM_DIAGRAM.links.map(({ d, label, x, y }) => (
        <g key={d}>
          <path d={d} className="system-diagram__link" markerEnd="url(#system-arrow)" />
          {label && (
            <text x={x} y={y} className="system-diagram__link-label">
              {label}
            </text>
          )}
        </g>
      ))}

      {SYSTEM_DIAGRAM.nodes.map(({ id, title, detail, x, y }) => (
        <g key={id} className={`system-diagram__node system-diagram__node--${id}`}>
          <rect x={x} y={y} width="200" height="68" rx="14" />
          <text x={x + 100} y={y + 30} className="system-diagram__title">
            {title}
          </text>
          <text x={x + 100} y={y + 51} className="system-diagram__detail">
            {detail}
          </text>
        </g>
      ))}
    </svg>
  );
}
