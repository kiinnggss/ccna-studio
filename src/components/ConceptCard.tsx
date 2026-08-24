import React, { useState } from 'react';
import type { ConceptCard as ConceptCardType } from '../types';

interface ConceptCardProps {
  card: ConceptCardType;
}

export default function ConceptCard({ card }: ConceptCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`pt-concept-card ${expanded ? 'expanded' : ''}`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="concept-header-row">
        <div className="concept-icon-box">{card.icon}</div>
        <div className="concept-title-box">
          <div className="concept-title">{card.title}</div>
          <span className="concept-highlight-badge">{card.highlight}</span>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
          {expanded ? '▲' : '▼'}
        </div>
      </div>

      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.5 }}>
        {card.description}
      </p>

      {expanded && (
        <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
          {card.deepDive && (
            <div
              style={{ fontSize: '12.5px', color: 'var(--text-primary)', marginBottom: '10px', lineHeight: 1.6 }}
              dangerouslySetInnerHTML={{ __html: card.deepDive }}
            />
          )}
          {card.formula && (
            <div
              style={{
                background: 'rgba(0, 102, 255, 0.1)',
                border: '1px solid rgba(0, 102, 255, 0.25)',
                padding: '8px 12px',
                borderRadius: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: 'var(--cisco-cyan)',
                marginBottom: '8px',
              }}
            >
              📐 <strong>Formula:</strong> {card.formula}
            </div>
          )}
          {card.examTip && (
            <div
              style={{
                background: 'rgba(255, 170, 0, 0.1)',
                border: '1px solid rgba(255, 170, 0, 0.25)',
                padding: '8px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                color: 'var(--neon-amber)',
              }}
            >
              ⚡ <strong>Exam Trap:</strong> {card.examTip}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
