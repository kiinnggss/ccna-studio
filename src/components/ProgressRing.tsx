import React from 'react';

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export default function ProgressRing({ 
  percent, 
  size = 60, 
  strokeWidth = 6, 
  label 
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <svg width={size} height={size}>
        <circle
          stroke="var(--surface-4)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          stroke="var(--brand-500)"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ transition: 'stroke-dashoffset var(--duration-slow) var(--ease-out-expo)', transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
        />
        <text 
          x="50%" 
          y="50%" 
          dominantBaseline="middle" 
          textAnchor="middle" 
          fill="var(--text-primary)"
          fontFamily="JetBrains Mono"
          fontSize={size * 0.25}
          fontWeight="600"
        >
          {percent}%
        </text>
      </svg>
      {label && <span className="label">{label}</span>}
    </div>
  );
}
