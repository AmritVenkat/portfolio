import type { ReactNode } from "react";

// Line drawings of how a featured project works, styled in globals.css.

function Box({
  x,
  y,
  w,
  label,
  solid,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  solid?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="46" rx="8" className={solid ? "d-solid" : "d-box"} />
      <text
        x={x + w / 2}
        y={y + 29.5}
        textAnchor="middle"
        className={solid ? "d-on-solid" : "d-text"}
      >
        {label}
      </text>
    </g>
  );
}

function Drawing({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 480 320"
      role="img"
      aria-label={title}
      className="drawing block h-auto w-full"
    >
      {children}
    </svg>
  );
}

function Touge() {
  const sources = ["GitHub", "Email", "Calendar", "Files"];
  return (
    <Drawing title="GitHub, email, calendar and files feed Touge. Touge answers directly, but proposed changes wait for approval.">
      {sources.map((label, i) => {
        const y = 28 + i * 73;
        return (
          <g key={label}>
            <path d={`M128 ${y + 23}C170 ${y + 23} 160 160 206 160`} className="d-line" />
            <Box x={16} y={y} w={112} label={label} />
          </g>
        );
      })}
      <path d="M254 126C262 74 290 74 330 74" className="d-line" />
      <path d="M254 194C262 246 290 246 330 246" className="d-line d-dash" />
      <circle cx="244" cy="160" r="45" className="d-solid" />
      <text x="244" y="166.5" textAnchor="middle" className="d-on-solid">
        Touge
      </text>
      <Box x={330} y={51} w={134} label="Answer" />
      <Box x={330} y={223} w={134} label="You approve" />
      <text x="397" y="293" textAnchor="middle" className="d-text">
        then change
      </text>
    </Drawing>
  );
}

function AgentGuard() {
  return (
    <Drawing title="The model proposes actions. A firewall written in code lets some through and blocks the rest.">
      <Box x={16} y={137} w={104} label="Model" solid />
      <path d="M120 150C166 150 160 84 212 84H346" className="d-line" />
      <path d="M120 170C166 170 160 236 212 236" className="d-line" />
      <rect x="218" y="20" width="58" height="280" rx="8" className="d-solid" />
      <text transform="translate(253.5 160) rotate(-90)" textAnchor="middle" className="d-on-solid">
        Firewall in code
      </text>
      <path d="M276 84H340" className="d-line" />
      <path d="M329 74L340 84L329 94" className="d-line" />
      <Box x={350} y={61} w={114} label="Allowed" />
      <path d="M192 222L212 250M212 222L192 250" className="d-line d-thick" />
      <text x="160" y="288" textAnchor="middle" className="d-text">
        Blocked
      </text>
      <text x="62" y="212" textAnchor="middle" className="d-text">
        proposes
      </text>
    </Drawing>
  );
}

export const drawings = {
  touge: Touge,
  agentguard: AgentGuard,
};

export type DrawingName = keyof typeof drawings;
