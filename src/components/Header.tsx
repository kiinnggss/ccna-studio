import React, { useState, useRef, useEffect } from 'react';
import type { ModuleData, ViewMode, AppProgress } from '../types';

interface HeaderProps {
  activeModule: ModuleData;
  modules: ModuleData[];
  viewMode: ViewMode;
  onViewChange: (mode: ViewMode) => void;
  onModuleSelect: (id: number) => void;
  onLaunchPT: () => void;
  onAutoType: () => void;
  progressPercent: number;
  progress: AppProgress;
}

export default function Header({
  activeModule,
  modules,
  viewMode,
  onViewChange,
  onModuleSelect,
  onLaunchPT,
  onAutoType,
  progressPercent,
  progress,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="cisco-navbar">
      {/* Left: Cisco Logo, Logical Mode, Module Selector */}
      <div className="cisco-navbar-left">
        {/* Cisco Waveform Vector Icon */}
        <div className="cisco-logo-icon" title="Cisco Packet Tracer Web Studio">
          <span className="cisco-bar" style={{ height: '6px' }} />
          <span className="cisco-bar" style={{ height: '14px' }} />
          <span className="cisco-bar" style={{ height: '10px' }} />
          <span className="cisco-bar" style={{ height: '18px' }} />
          <span className="cisco-bar" style={{ height: '10px' }} />
          <span className="cisco-bar" style={{ height: '14px' }} />
          <span className="cisco-bar" style={{ height: '6px' }} />
        </div>

        {/* Logical / Physical Workspace Pill */}
        <div className="cisco-mode-pill">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
            <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
            <circle cx="8" cy="12" r="2" />
          </svg>
          <span>Logical</span>
          <span style={{ fontSize: '9px', opacity: 0.6 }}>▾</span>
        </div>

        {/* Module Switcher Dropdown */}
        <div ref={dropdownRef} style={{ position: 'relative' }}>
          <button 
            className="cisco-breadcrumb"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span style={{ color: 'var(--cisco-cyan)' }}>CCNA Studio</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span style={{ color: 'var(--text-pure)' }}>Mod {activeModule.id}: {activeModule.shortName}</span>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>▾</span>
          </button>

          {dropdownOpen && (
            <div className="pt-module-dropdown">
              <div style={{ padding: '8px 12px 6px', fontSize: '10px', fontWeight: 800, letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
                CCNA 200-301 CURRICULUM MODULES
              </div>
              {modules.map((m) => {
                const modCompleted = progress.modules[m.id]?.completedTaskIds.length || 0;
                const totalTasks = Math.max(m.tasks.length, 1);
                const pct = Math.round((modCompleted / totalTasks) * 100);
                const isActive = activeModule.id === m.id;

                return (
                  <div
                    key={m.id}
                    className={`pt-module-option ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      onModuleSelect(m.id);
                      setDropdownOpen(false);
                    }}
                  >
                    <span>{m.icon}</span>
                    <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      Mod {m.id}: {m.title}
                    </span>
                    <span className="pt-module-progress-chip">{pct}%</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Center: Interactive Mode Tabs */}
      <div className="cisco-navbar-center">
        <button
          className={`cisco-nav-tab ${viewMode === 'guided' ? 'active' : ''}`}
          onClick={() => onViewChange('guided')}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <span>Simulation Lab</span>
        </button>

        <button
          className={`cisco-nav-tab ${viewMode === 'textbook' ? 'active' : ''}`}
          onClick={() => onViewChange('textbook')}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <span>Textbook</span>
        </button>

        <button
          className={`cisco-nav-tab ${viewMode === 'quiz' ? 'active' : ''}`}
          onClick={() => onViewChange('quiz')}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>CCNA Quiz</span>
        </button>

        <button
          className={`cisco-nav-tab ${viewMode === 'subnet' ? 'active' : ''}`}
          onClick={() => onViewChange('subnet')}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="12" y1="8" x2="12" y2="16" />
          </svg>
          <span>Subnet Drill</span>
        </button>
      </div>

      {/* Right: Actions & XP Badge */}
      <div className="cisco-navbar-right">
        <button className="btn-cisco-pill btn-cisco-ghost" onClick={onAutoType} title="Auto-type IOS configuration commands">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          <span>Auto-Type</span>
        </button>

        <button className="btn-cisco-pill btn-cisco-primary" onClick={onLaunchPT} title="Launch Cisco Packet Tracer with .pkt lab">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          <span>Open in Packet Tracer</span>
        </button>

        {/* Live Total XP Badge */}
        <div className="cisco-xp-badge" title="Total XP Earned">
          <span>⚡</span>
          <span>{progress.totalXp} XP</span>
        </div>

        {/* Module Completion Ring */}
        <div style={{ position: 'relative', width: '32px', height: '32px' }} title={`Module completion: ${progressPercent}%`}>
          <svg width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="13" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
            <circle
              cx="16"
              cy="16"
              r="13"
              fill="none"
              stroke="var(--neon-green)"
              strokeWidth="3"
              strokeDasharray={2 * Math.PI * 13}
              strokeDashoffset={(2 * Math.PI * 13) - (progressPercent / 100) * (2 * Math.PI * 13)}
              strokeLinecap="round"
              transform="rotate(-90 16 16)"
              style={{ transition: 'stroke-dashoffset 0.4s ease' }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
            {progressPercent}%
          </div>
        </div>
      </div>
    </header>
  );
}
