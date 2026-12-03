import * as React from "react";

import { cn } from "@/lib/utils";

type MapNode = {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
  caption: string;
};

const nodes: readonly MapNode[] = [
  {
    id: "client",
    label: "CLIENT",
    sublabel: "Web + partner",
    x: 130,
    y: 14,
    width: 140,
    height: 44,
    caption: "Requests arrive from internal tools and partner-facing clients.",
  },
  {
    id: "api",
    label: "API",
    sublabel: "Spring Boot / REST",
    x: 130,
    y: 86,
    width: 140,
    height: 48,
    caption: "The contract layer. Validation, auth, and routing live here.",
  },
  {
    id: "claims",
    label: "CLAIMS",
    sublabel: "Domain service",
    x: 8,
    y: 184,
    width: 118,
    height: 52,
    caption:
      "Reimbursement workflows and the state that has to stay correct.",
  },
  {
    id: "rules",
    label: "RULES",
    sublabel: "Eligibility",
    x: 141,
    y: 184,
    width: 118,
    height: 52,
    caption:
      "Eligibility and payment rules, kept explicit instead of buried in code.",
  },
  {
    id: "notify",
    label: "NOTIFY",
    sublabel: "Events",
    x: 274,
    y: 184,
    width: 118,
    height: 52,
    caption: "Status changes and downstream events leave the system here.",
  },
  {
    id: "data",
    label: "DATA",
    sublabel: "SQL",
    x: 130,
    y: 294,
    width: 140,
    height: 48,
    caption:
      "SQL is still the source of truth. Queries and indexes are part of the design.",
  },
];

const paths = [
  { id: "client-api", d: "M200 58 V86", nodes: ["client", "api"] },
  {
    id: "api-claims",
    d: "M200 134 V158 H67 V184",
    nodes: ["api", "claims"],
  },
  { id: "api-rules", d: "M200 134 V184", nodes: ["api", "rules"] },
  {
    id: "api-notify",
    d: "M200 134 V158 H333 V184",
    nodes: ["api", "notify"],
  },
  {
    id: "claims-data",
    d: "M67 236 V266 H200 V294",
    nodes: ["claims", "data"],
  },
  { id: "rules-data", d: "M200 236 V294", nodes: ["rules", "data"] },
  {
    id: "notify-data",
    d: "M333 236 V266 H200 V294",
    nodes: ["notify", "data"],
  },
] as const;

export function SystemMap() {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const activeNode = nodes.find((node) => node.id === activeId);

  const isPathActive = (pathNodes: readonly string[]) =>
    activeId !== null && pathNodes.includes(activeId);

  return (
    <div className="relative border border-line bg-paper-raised">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="signal-dot" aria-hidden="true" />
          <span className="eyebrow text-ink">System map</span>
        </div>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
          Conceptual
        </span>
      </div>

      <div className="relative overflow-hidden p-4">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 400 360"
          className="relative block h-auto w-full"
          role="img"
          aria-label="A conceptual diagram of a client, API, three services, and a SQL data layer."
        >
          {paths.map((path) => (
            <path
              key={path.id}
              d={path.d}
              fill="none"
              strokeWidth={1}
              strokeDasharray="3 7"
              className={cn(
                "animate-line-flow transition-colors duration-300",
                isPathActive(path.nodes) ? "stroke-signal" : "stroke-line-strong",
              )}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {nodes.map((node) => {
            const active = activeId === node.id;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label} ${node.sublabel}: ${node.caption}`}
                aria-pressed={active}
                onClick={() =>
                  setActiveId((current) =>
                    current === node.id ? null : node.id,
                  )
                }
                onFocus={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveId((current) =>
                      current === node.id ? null : node.id,
                    );
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.width}
                  height={node.height}
                  className={cn(
                    "transition-colors duration-300",
                    active
                      ? "fill-ink stroke-ink"
                      : "fill-paper stroke-line-strong",
                  )}
                  strokeWidth={1}
                />
                <text
                  x={node.x + node.width / 2}
                  y={node.y + 19}
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[11px] font-medium tracking-[0.08em] transition-colors duration-300",
                    active ? "fill-paper" : "fill-ink",
                  )}
                >
                  {node.label}{" "}
                </text>
                <text
                  x={node.x + node.width / 2}
                  y={node.y + 34}
                  textAnchor="middle"
                  className={cn(
                    "font-sans text-[10px] transition-colors duration-300",
                    active ? "fill-paper/65" : "fill-ink-muted",
                  )}
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        className="min-h-[5.25rem] border-t border-line px-4 py-3"
        aria-live="polite"
      >
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal-deep">
          {activeNode ? activeNode.label : "Select a node"}
        </p>
        <p className="mt-1 max-w-[42ch] text-xs leading-relaxed text-muted-foreground">
          {activeNode
            ? activeNode.caption
            : "A conceptual view of the layers I work across. Not a client diagram."}
        </p>
      </div>
    </div>
  );
}
