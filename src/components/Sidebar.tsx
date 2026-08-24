import React from 'react';
import type {  ModuleData, AppProgress, ViewMode  } from '../types';

interface SidebarProps {
  modules: ModuleData[];
  activeModuleId: number;
  progress: AppProgress;
  viewMode: ViewMode;
  onModuleSelect: (id: number) => void;
  onViewChange: (mode: ViewMode) => void;
}

export default function Sidebar({
  modules,
  activeModuleId,
  progress,
  viewMode,
  onModuleSelect,
  onViewChange
}: SidebarProps) {
  const totalCompletedTasks = Object.values(progress.modules).reduce(
    (sum, modProgress) => sum + (modProgress?.completedTaskIds?.length || 0),
    0
  );
  
  const totalTasks = modules.reduce((sum, mod) => sum + (mod.tasks?.length || 0), 0);
  const overallPercent = totalTasks > 0 ? Math.round((totalCompletedTasks / totalTasks) * 100) : 0;

  return (
    <aside className="app-sidebar">
      <div style={{ padding: '24px 16px', borderBottom: '1px solid var(--surface-3)' }}>
        <h1 className="font-display heading-2">CCNA Studio</h1>
        <div className="badge badge-accent" style={{ marginTop: '8px' }}>200-301</div>
      </div>

      <div className="sidebar-section" style={{ borderBottom: '1px solid var(--surface-3)', paddingBottom: '16px' }}>
        <div className="sidebar-section-title">MODULES</div>
        <div className="stagger-children">
          {modules.map((mod) => {
            const pct = Math.round(((progress.modules[mod.id]?.completedTaskIds?.length || 0) / Math.max(mod.tasks.length, 1)) * 100);
            const r = 8;
            const circ = 2 * Math.PI * r;
            const offset = circ - (pct / 100) * circ;

            return (
              <button
                key={mod.id}
                className={`sidebar-item ${activeModuleId === mod.id && viewMode !== 'subnet' ? 'active' : ''}`}
                onClick={() => {
                  onModuleSelect(mod.id);
                  if (viewMode === 'subnet') onViewChange('guided');
                }}
              >
                <span className="sidebar-icon">{mod.icon}</span>
                <span style={{ flex: 1, textAlign: 'left' }}>{mod.shortName}</span>
                <span className="sidebar-progress" style={{ display: 'flex', alignItems: 'center' }}>
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" fill="none" stroke="var(--surface-4)" strokeWidth="2.5" />
                    <circle 
                      cx="10" 
                      cy="10" 
                      r="8" 
                      fill="none" 
                      stroke="var(--brand-400)" 
                      strokeWidth="2.5" 
                      strokeDasharray={circ} 
                      strokeDashoffset={offset} 
                      strokeLinecap="round" 
                      transform="rotate(-90 10 10)" 
                    />
                  </svg>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-title">TOOLS</div>
        <button
          className={`sidebar-item ${viewMode === 'subnet' ? 'active' : ''}`}
          onClick={() => onViewChange('subnet')}
        >
          <span className="sidebar-icon">🧮</span>
          <span>Subnet Trainer</span>
        </button>
        <button className="sidebar-item">
          <span className="sidebar-icon">📝</span>
          <span>Exam Simulator</span>
        </button>
      </div>

      <div style={{ marginTop: 'auto' }} className="sidebar-section">
        <div className="sidebar-section-title">PROGRESS</div>
        <div className="card" style={{ padding: '16px' }}>
          <div className="label">TOTAL XP</div>
          <div className="heading-2 font-display" style={{ color: 'var(--brand-400)', marginTop: '4px', marginBottom: '8px' }}>
            {progress.totalXp}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            {totalCompletedTasks} labs completed
          </div>
          <div className="progress-track" style={{ height: '4px', background: 'var(--surface-4)' }}>
            <div className="progress-fill" style={{ width: `${overallPercent}%`, background: 'var(--brand-400)' }}></div>
          </div>
        </div>
      </div>
    </aside>
  );
}
