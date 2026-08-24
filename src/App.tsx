/* ============================================================
   CCNA Studio — Next-Gen Cisco Packet Tracer & CCNA Cyber Studio
   Master Application Orchestrator
   ============================================================ */

import React, { useState, useCallback, useEffect } from 'react';
import type { CliState, CliResult, ViewMode, AppProgress, TopologyNode } from './types';
import { createInitialCliState, processCommand, getPrompt } from './cli-engine';
import { modules } from './data';
import {
  loadProgress,
  saveProgress,
  markTaskComplete,
  recordQuizAnswer,
  recordSubnetResult,
  getModuleCompletionPercent,
} from './store';

// Components
import Header from './components/Header';
import Terminal from './components/Terminal';
import LessonView from './components/LessonView';
import ConceptCard from './components/ConceptCard';
import TaskChecklist from './components/TaskChecklist';
import QuizEngine from './components/QuizEngine';
import SubnetTrainer from './components/SubnetTrainer';
import TopologyDiagram from './components/TopologyDiagram';

export default function App() {
  // ── Core State ──
  const [cliState, setCliState] = useState<CliState>(() => createInitialCliState());
  const [activeModuleId, setActiveModuleId] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('guided');
  const [progress, setProgress] = useState<AppProgress>(() => loadProgress());
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [activePanelTab, setActivePanelTab] = useState<'tasks' | 'principles'>('tasks');
  const [activeTool, setActiveTool] = useState('select');
  const [activeDockCat, setActiveDockCat] = useState('routers');
  const [simMode, setSimMode] = useState<'realtime' | 'sim'>('realtime');
  const [selectedNode, setSelectedNode] = useState<TopologyNode | null>(null);

  const [terminalLines, setTerminalLines] = useState<{ type: string; text: string }[]>([
    { type: 'system', text: 'Cisco IOS Software, ISR Software (X86_64_LINUX_IOSD-UNIVERSALK9-M), Version 17.3.4a' },
    { type: 'system', text: 'Technical Support: http://www.cisco.com/techsupport' },
    { type: 'system', text: '────────────────────────────────────────────────────────────' },
    { type: 'system', text: 'Connected to local console line. Type "enable" to begin.' },
  ]);

  const activeModule = modules[activeModuleId] || modules[0];

  // ── Persistence ──
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // ── CLI Command Handler ──
  const handleCommand = useCallback(
    (command: string) => {
      const prompt = getPrompt(cliState);

      // Add the input line
      const newLines = [
        ...terminalLines,
        { type: 'input', text: `${prompt} ${command}` },
      ];

      if (!command.trim()) {
        setTerminalLines(newLines);
        return;
      }

      const result: CliResult = processCommand(cliState, command);
      setCliState(result.newState);

      // Add output
      if (result.output) {
        newLines.push({
          type: result.isError ? 'error' : 'output',
          text: result.output,
        });
      }

      setTerminalLines(newLines);

      // Check task completion
      const mod = modules[activeModuleId];
      if (mod) {
        const modProgress = progress.modules[activeModuleId];
        const completedIds = modProgress?.completedTaskIds || [];

        for (const task of mod.tasks) {
          if (!completedIds.includes(task.id)) {
            try {
              if (task.check(result.newState)) {
                setProgress((prev) =>
                  markTaskComplete(prev, activeModuleId, task.id, task.xp)
                );
              }
            } catch {
              // Skip check errors
            }
          }
        }
      }
    },
    [cliState, terminalLines, activeModuleId, progress]
  );

  // ── Module Switch ──
  const handleModuleSelect = useCallback((id: number) => {
    setActiveModuleId(id);
    setCliState(createInitialCliState());
    setSelectedNode(null);
    setTerminalLines([
      { type: 'system', text: `── CCNA Module ${id}: ${modules[id]?.title || 'Unknown'} ──` },
      { type: 'system', text: 'Cisco IOS state initialized. Type "enable" to enter Privileged EXEC mode.' },
    ]);
  }, []);

  // ── Packet Tracer Desktop Launch ──
  const handleLaunchPT = useCallback(async () => {
    try {
      const res = await fetch('/api/launch-pt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ labFile: activeModule.ptLabFile }),
      });
      const data = await res.json();
      setTerminalLines((prev) => [
        ...prev,
        { type: 'system', text: `[Cisco Packet Tracer] ${data.message}` },
      ]);
    } catch {
      setTerminalLines((prev) => [
        ...prev,
        {
          type: 'error',
          text: '[Cisco Packet Tracer] Could not connect to desktop helper. Run "node server.cjs" to enable background launcher.',
        },
      ]);
    }
  }, [activeModule]);

  // ── Auto-Type Macro ──
  const handleAutoType = useCallback(() => {
    const cmds = activeModule.autoTypeCommands;
    let delay = 0;

    for (const cmd of cmds) {
      setTimeout(() => handleCommand(cmd), delay);
      delay += 650;
    }
  }, [activeModule, handleCommand]);

  // ── Quiz Handler ──
  const handleQuizAnswer = useCallback(
    (questionId: string, correct: boolean) => {
      setProgress((prev) => recordQuizAnswer(prev, activeModuleId, questionId, correct));
    },
    [activeModuleId]
  );

  // ── Subnet Handler ──
  const handleSubnetResult = useCallback((correct: boolean) => {
    setProgress((prev) => recordSubnetResult(prev, correct));
  }, []);

  // ── Task Complete Handler ──
  const handleTaskComplete = useCallback(
    (taskId: string, xp: number) => {
      setProgress((prev) => markTaskComplete(prev, activeModuleId, taskId, xp));
    },
    [activeModuleId]
  );

  // ── Node Click in Topology ──
  const handleSelectNode = (node: TopologyNode) => {
    setSelectedNode(node);
    setTerminalOpen(true);
    // If device matches hostname or is router, switch hostname
    if (node.type === 'router' || node.type === 'switch') {
      setCliState((prev) => ({
        ...prev,
        hostname: node.label,
      }));
    }
  };

  // ── Computed Values ──
  const moduleProgress = progress.modules[activeModuleId];
  const completedTaskIds = moduleProgress?.completedTaskIds || [];
  const quizScores = moduleProgress?.quizScores || [];
  const progressPercent = getModuleCompletionPercent(
    progress,
    activeModuleId,
    activeModule.tasks.length
  );

  return (
    <div className="studio-root">
      {/* ── Top Cisco Bar ── */}
      <Header
        activeModule={activeModule}
        modules={modules}
        viewMode={viewMode}
        onViewChange={setViewMode}
        onModuleSelect={handleModuleSelect}
        onLaunchPT={handleLaunchPT}
        onAutoType={handleAutoType}
        progressPercent={progressPercent}
        progress={progress}
      />

      {/* ── Main Studio Body ── */}
      <div className="studio-body">
        {viewMode === 'guided' ? (
          /* ── Full Packet Tracer Studio Canvas ── */
          <div className="pt-canvas-container">
            {/* Floating Left Tool Palette */}
            <div className="pt-tool-palette">
              <button
                className={`pt-tool-btn ${activeTool === 'select' ? 'active' : ''}`}
                onClick={() => setActiveTool('select')}
                title="Select Tool"
              >
                ⛶
              </button>
              <button
                className={`pt-tool-btn ${activeTool === 'zoom' ? 'active' : ''}`}
                onClick={() => setActiveTool('zoom')}
                title="Zoom Tool"
              >
                🔍
              </button>
              <button
                className={`pt-tool-btn ${activeTool === 'del' ? 'active' : ''}`}
                onClick={() => setActiveTool('del')}
                title="Delete Object"
              >
                ⊗
              </button>
              <button
                className={`pt-tool-btn ${activeTool === 'note' ? 'active' : ''}`}
                onClick={() => setActiveTool('note')}
                title="Place Note"
              >
                📝
              </button>
              <button
                className={`pt-tool-btn ${activeTool === 'pdu' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTool('pdu');
                  handleCommand('ping 192.168.10.50');
                }}
                title="Send Simple PDU Packet (Ping)"
              >
                ✉
              </button>
            </div>

            {/* Floating Real-Time / Simulation Mode Toggle */}
            <div className="pt-sim-mode-toggle">
              <button
                className={`pt-mode-btn ${simMode === 'realtime' ? 'active' : ''}`}
                onClick={() => setSimMode('realtime')}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Real time</span>
              </button>
              <button
                className={`pt-mode-btn ${simMode === 'sim' ? 'active' : ''}`}
                onClick={() => setSimMode('sim')}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>Simulation</span>
              </button>
            </div>

            {/* Interactive Network Topology Visualizer */}
            <TopologyDiagram
              topology={activeModule.topology}
              cliState={cliState}
              onSelectNode={handleSelectNode}
              selectedNodeId={selectedNode?.id}
            />

            {/* Floating Cisco IOS CLI Modal Console */}
            {terminalOpen && (
              <Terminal
                cliState={cliState}
                onCommand={handleCommand}
                lines={terminalLines}
                onClose={() => setTerminalOpen(false)}
              />
            )}

            {/* Floating Bottom Device Drawer / Palette */}
            <div className="pt-device-dock">
              <span className="pt-dock-label">End Devices</span>
              <div className="pt-dock-category">
                <button
                  className={`pt-dock-item ${activeDockCat === 'pc' ? 'active' : ''}`}
                  onClick={() => setActiveDockCat('pc')}
                  title="PC Workstation"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </button>
                <button
                  className={`pt-dock-item ${activeDockCat === 'routers' ? 'active' : ''}`}
                  onClick={() => setActiveDockCat('routers')}
                  title="Cisco Routers"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v10M7 12h10" />
                  </svg>
                </button>
                <button
                  className={`pt-dock-item ${activeDockCat === 'switches' ? 'active' : ''}`}
                  onClick={() => setActiveDockCat('switches')}
                  title="Cisco Catalyst Switches"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <line x1="7" y1="12" x2="17" y2="12" />
                  </svg>
                </button>
                <button
                  className={`pt-dock-item ${activeDockCat === 'cables' ? 'active' : ''}`}
                  onClick={() => setActiveDockCat('cables')}
                  title="Connections / Cables"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </button>
                <button
                  className={`pt-dock-item ${activeDockCat === 'cloud' ? 'active' : ''}`}
                  onClick={() => setActiveDockCat('cloud')}
                  title="WAN Cloud / Internet"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                </button>
              </div>

              {!terminalOpen && (
                <button
                  className="btn-cisco-pill btn-cisco-primary"
                  onClick={() => setTerminalOpen(true)}
                  style={{ marginLeft: '12px', padding: '5px 12px', fontSize: '11px' }}
                >
                  ⚡ Open Device Console
                </button>
              )}
            </div>

            {/* Floating Right Simulation & Tasks Panel */}
            <div className="pt-sim-panel">
              {/* Panel Header */}
              <div className="pt-panel-header">
                <div className="pt-panel-title">
                  <span style={{ color: 'var(--cisco-cyan)' }}>Simulation Panel</span>
                </div>

                <div className="pt-playback-controls">
                  <button className="pt-play-btn" title="Step Back">⏮</button>
                  <button className="pt-play-btn" title="Play/Pause">⏸</button>
                  <button className="pt-play-btn" title="Step Forward">⏭</button>
                </div>
              </div>

              {/* Panel Tabs */}
              <div className="pt-panel-tabs">
                <button
                  className={`pt-panel-tab ${activePanelTab === 'tasks' ? 'active' : ''}`}
                  onClick={() => setActivePanelTab('tasks')}
                >
                  Lab Tasks ({completedTaskIds.length}/{activeModule.tasks.length})
                </button>
                <button
                  className={`pt-panel-tab ${activePanelTab === 'principles' ? 'active' : ''}`}
                  onClick={() => setActivePanelTab('principles')}
                >
                  Core Principles ({activeModule.conceptCards.length})
                </button>
              </div>

              {/* Panel Scrollable Body */}
              <div className="pt-panel-body">
                {activePanelTab === 'tasks' ? (
                  <>
                    <div style={{ marginBottom: '8px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        OBJECTIVES & VERIFICATION
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        Configure the device in the CLI console to fulfill each blueprint task.
                      </div>
                    </div>

                    <TaskChecklist
                      tasks={activeModule.tasks}
                      cliState={cliState}
                      completedTaskIds={completedTaskIds}
                      onTaskComplete={handleTaskComplete}
                    />

                    {/* Module Progress Footer */}
                    <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>
                          Module 0 Completion
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 800, color: 'var(--neon-green)' }}>
                          {progressPercent}%
                        </span>
                      </div>
                      <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                        <div
                          style={{
                            height: '100%',
                            width: `${progressPercent}%`,
                            background: 'linear-gradient(90deg, var(--cisco-blue), var(--neon-green))',
                            borderRadius: '9999px',
                            transition: 'width 0.4s ease',
                          }}
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ marginBottom: '8px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        HIGH-YIELD CCNA THEORY
                      </div>
                    </div>
                    {activeModule.conceptCards.map((card) => (
                      <ConceptCard key={card.id} card={card} />
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        ) : viewMode === 'textbook' ? (
          /* ── Fullscreen Textbook Reader ── */
          <div className="studio-fullscreen-view">
            <div className="studio-content-container">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="btn-cisco-pill btn-cisco-ghost">
                  Module {activeModule.id} Curriculum
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                  Exam Weight: {activeModule.examWeight}
                </span>
              </div>
              <LessonView sections={activeModule.lessons} />
            </div>
          </div>
        ) : viewMode === 'quiz' ? (
          /* ── Fullscreen CCNA Exam Quiz Engine ── */
          <div className="studio-fullscreen-view">
            <div className="studio-content-container">
              <QuizEngine
                questions={activeModule.quizQuestions}
                moduleId={activeModuleId}
                onAnswer={handleQuizAnswer}
                previousScores={quizScores}
              />
            </div>
          </div>
        ) : (
          /* ── Fullscreen Subnet Cyber Drill ── */
          <div className="studio-fullscreen-view">
            <div className="studio-content-container">
              <SubnetTrainer
                onResult={handleSubnetResult}
                stats={{
                  completed: progress.subnetProblemsCompleted,
                  correct: progress.subnetProblemsCorrect,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
