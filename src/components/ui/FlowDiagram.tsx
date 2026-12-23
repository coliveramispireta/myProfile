import type { Diagram } from "@/content/types";

const WIDTH = 380;
const NODE_H = 46;
const ROW_GAP = 40;
const COL_GAP = 14;
const PAD = 3;

/** Dibuja la arquitectura de un proyecto a partir de filas y conexiones. */
export default function FlowDiagram({ diagram }: { diagram: Diagram }) {
  const { rows, edges, alt, caption } = diagram;
  const height = rows.length * NODE_H + (rows.length - 1) * ROW_GAP + PAD * 2;

  const nodes = rows.flatMap((row, r) => {
    const w = row.length === 1 ? 216 : (WIDTH - PAD * 2 - COL_GAP * (row.length - 1)) / row.length;
    const total = w * row.length + COL_GAP * (row.length - 1);
    return row.map((node, c) => ({
      ...node,
      w,
      x: (WIDTH - total) / 2 + c * (w + COL_GAP),
      y: PAD + r * (NODE_H + ROW_GAP),
    }));
  });
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <figure>
      <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={alt} className="mx-auto block w-full max-w-[26rem]">
        {edges.map(([from, to]) => {
          const a = byId.get(from);
          const b = byId.get(to);
          if (!a || !b) return null;
          const x1 = a.x + a.w / 2;
          const x2 = b.x + b.w / 2;
          const y1 = a.y + NODE_H;
          const mid = (y1 + b.y) / 2;
          return (
            <path
              key={`${from}-${to}`}
              d={`M${x1} ${y1}C${x1} ${mid} ${x2} ${mid} ${x2} ${b.y}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2}
              className="flow"
            />
          );
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <rect
              x={n.x}
              y={n.y}
              width={n.w}
              height={NODE_H}
              rx={8}
              fill={n.key ? "var(--gold)" : "var(--bg)"}
              stroke={n.key ? "var(--gold)" : "var(--line)"}
              strokeWidth={1.5}
            />
            <text
              x={n.x + n.w / 2}
              y={n.y + NODE_H / 2}
              dominantBaseline="central"
              textAnchor="middle"
              fontSize={15}
              fontWeight={600}
              fill={n.key ? "var(--on-gold)" : "var(--ink)"}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mx-auto mt-5 max-w-[26rem] text-center text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
