import React from 'react';
import type { TopologyData, CliState, TopologyNode } from '../types';

interface TopologyDiagramProps {
  topology: TopologyData;
  cliState: CliState;
  onSelectNode?: (node: TopologyNode) => void;
  selectedNodeId?: string;
}

export default function TopologyDiagram({
  topology,
  cliState,
  onSelectNode,
  selectedNodeId,
}: TopologyDiagramProps) {
  // Map coordinates to center workspace area (between left tool palette and right simulation panel, above bottom console)
  const mapX = (x: number) => 30 + (x / 100) * 36;
  const mapY = (y: number) => 22 + (y / 100) * 44;

  // Render SVG Vector device icons
  const renderDeviceSvg = (type: string) => {
    switch (type) {
      case 'router':
        return (
          <svg viewBox="0 0 36 36" fill="none" className="pt-device-icon">
            <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="2" fill="rgba(0,102,255,0.15)" />
            <path d="M18 7v6m0-6l-2.5 2.5M18 7l2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M18 29v-6m0 6l-2.5-2.5M18 29l2.5-2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M7 18h6M7 18l2.5-2.5M7 18l2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M29 18h-6m6 0l-2.5-2.5M29 18l2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'switch':
        return (
          <svg viewBox="0 0 36 36" fill="none" className="pt-device-icon">
            <rect x="4" y="9" width="28" height="18" rx="4" stroke="currentColor" strokeWidth="2" fill="rgba(0,229,255,0.12)" />
            <path d="M9 15h18M9 15l3-2.5M9 15l3 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M27 21H9m18 0l-3-2.5m3 2.5l-3 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      case 'server':
        return (
          <svg viewBox="0 0 36 36" fill="none" className="pt-device-icon">
            <rect x="6" y="6" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="2" fill="rgba(168,85,247,0.12)" />
            <line x1="6" y1="14" x2="30" y2="14" stroke="currentColor" strokeWidth="1.5" />
            <line x1="6" y1="22" x2="30" y2="22" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="10" cy="10" r="1.5" fill="var(--neon-green)" />
            <circle cx="10" cy="18" r="1.5" fill="var(--neon-green)" />
            <circle cx="10" cy="26" r="1.5" fill="var(--neon-green)" />
          </svg>
        );
      case 'cloud':
        return (
          <svg viewBox="0 0 36 36" fill="none" className="pt-device-icon">
            <path
              d="M10 24h16a6 6 0 0 0 1.5-11.8 8 8 0 0 0-15-2.2A6 6 0 0 0 10 24z"
              stroke="currentColor"
              strokeWidth="2"
              fill="rgba(56,189,248,0.15)"
            />
          </svg>
        );
      case 'firewall':
        return (
          <svg viewBox="0 0 36 36" fill="none" className="pt-device-icon">
            <path
              d="M18 4l12 5v9c0 7.5-5.5 13.5-12 15-6.5-1.5-12-7.5-12-15V9l12-5z"
              stroke="currentColor"
              strokeWidth="2"
              fill="rgba(255,71,102,0.15)"
            />
            <path d="M14 18h8M18 14v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      default: // PC / Workstation
        return (
          <svg viewBox="0 0 36 36" fill="none" className="pt-device-icon">
            <rect x="5" y="6" width="26" height="18" rx="2.5" stroke="currentColor" strokeWidth="2" fill="rgba(255,255,255,0.06)" />
            <line x1="18" y1="24" x2="18" y2="29" stroke="currentColor" strokeWidth="2" />
            <line x1="12" y1="29" x2="24" y2="29" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div className="pt-topology-layer">
      {/* SVG Connecting Cables */}
      <svg className="topology-svg">
        <defs>
          <filter id="cable-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {topology.links.map((link, idx) => {
          const fromNode = topology.nodes.find((n) => n.id === link.from);
          const toNode = topology.nodes.find((n) => n.id === link.to);
          if (!fromNode || !toNode) return null;

          const x1 = mapX(fromNode.x);
          const y1 = mapY(fromNode.y);
          const x2 = mapX(toNode.x);
          const y2 = mapY(toNode.y);

          const isLinkActive =
            cliState.hostname === fromNode.id ||
            cliState.hostname === toNode.id ||
            cliState.hostname === fromNode.label ||
            cliState.hostname === toNode.label;

          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;

          return (
            <g key={idx}>
              {/* Cable Glow Layer */}
              {isLinkActive && (
                <line
                  x1={`${x1}%`}
                  y1={`${y1}%`}
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  className="topology-cable-glow"
                />
              )}

              {/* Physical Dark Cable */}
              <line
                x1={`${x1}%`}
                y1={`${y1}%`}
                x2={`${x2}%`}
                y2={`${y2}%`}
                className={`topology-cable-line ${isLinkActive ? 'topology-cable-active' : ''}`}
              />

              {/* Cable Protocol / Port Label */}
              {link.label && (
                <g transform={`translate(0, -6)`}>
                  <rect
                    x={`${midX}%`}
                    y={`${midY}%`}
                    width={link.label.length * 6.5 + 16}
                    height="18"
                    rx="4"
                    fill="#15161c"
                    stroke="rgba(255,255,255,0.1)"
                    transform={`translate(-${(link.label.length * 6.5 + 16) / 2}, -9)`}
                  />
                  <text
                    x={`${midX}%`}
                    y={`${midY}%`}
                    fill="var(--text-secondary)"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    fontWeight="600"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {link.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Network Device Nodes */}
      {topology.nodes.map((node) => {
        const posX = mapX(node.x);
        const posY = mapY(node.y);

        const isDeviceActive =
          cliState.hostname === node.id ||
          cliState.hostname === node.label ||
          selectedNodeId === node.id;

        return (
          <div
            key={node.id}
            className={`pt-device-node ${isDeviceActive ? 'active' : ''}`}
            style={{
              left: `${posX}%`,
              top: `${posY}%`,
            }}
            onClick={() => onSelectNode?.(node)}
            title={`Click to open IOS console for ${node.label}`}
          >
            <div className="pt-device-card">
              {renderDeviceSvg(node.type)}
              {/* Glowing Green Port Connection LEDs */}
              <div className="pt-port-led left" />
              <div className="pt-port-led right" />
            </div>

            <div className="pt-device-info">
              <span className="pt-device-name">{node.label}</span>
              {node.ip && <span className="pt-device-ip">{node.ip}</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
