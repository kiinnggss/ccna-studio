/**
 * Terminal — Cisco IOS Interactive Console Modal Window
 * Matching Cisco Packet Tracer Modern Redesign (original-d02ed97f802a0cda552e58568cc3665c.webp)
 */
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import type { CliState } from '../types';
import { getPrompt } from '../cli-engine';

interface TerminalLine {
  type: string; // 'input' | 'output' | 'error' | 'system' | 'success'
  text: string;
}

interface TerminalProps {
  cliState: CliState;
  onCommand: (command: string) => void;
  lines: TerminalLine[];
  onClose?: () => void;
}

export default function Terminal({ cliState, onCommand, lines, onClose }: TerminalProps) {
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [activeTab, setActiveTab] = useState<'physical' | 'config' | 'cli' | 'attributes'>('cli');
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  const prompt = useMemo(() => getPrompt(cliState), [cliState]);

  // Auto-scroll to bottom when new lines arrive
  useEffect(() => {
    if (screenRef.current) {
      screenRef.current.scrollTop = screenRef.current.scrollHeight;
    }
  }, [lines.length]);

  // Auto-focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        const cmd = input;
        onCommand(cmd);
        setInput('');
        setHistoryIndex(-1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const h = cliState.history;
        if (h.length > 0) {
          const nextIdx = historyIndex < h.length - 1 ? historyIndex + 1 : historyIndex;
          setHistoryIndex(nextIdx);
          setInput(h[h.length - 1 - nextIdx]);
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const h = cliState.history;
        if (historyIndex > 0) {
          const nextIdx = historyIndex - 1;
          setHistoryIndex(nextIdx);
          setInput(h[h.length - 1 - nextIdx]);
        } else if (historyIndex === 0) {
          setHistoryIndex(-1);
          setInput('');
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        // Smart tab completion
        const lower = input.toLowerCase();
        const completions: Record<string, string> = {
          en: 'enable',
          conf: 'configure terminal',
          'sh r': 'show running-config',
          'sh ip i': 'show ip interface brief',
          'sh ip r': 'show ip route',
          'sh vl': 'show vlan brief',
          'sh sp': 'show spanning-tree',
          'sh ip o': 'show ip ospf neighbor',
          'sh ip n': 'show ip nat translations',
          'sh ac': 'show access-lists',
          'sh ip d': 'show ip dhcp binding',
          'sh cd': 'show cdp neighbors',
          'sh ver': 'show version',
          wr: 'write memory',
          'no sh': 'no shutdown',
          'int g': 'interface GigabitEthernet0/0',
          'ip a': 'ip address ',
        };
        for (const [prefix, full] of Object.entries(completions)) {
          if (lower.startsWith(prefix) && lower.length <= prefix.length + 3) {
            setInput(full);
            return;
          }
        }
      }
    },
    [input, cliState.history, historyIndex, onCommand]
  );

  const getLineClass = (type: string, text: string): string => {
    if (type === 'error') return 'cli-line-error';
    if (type === 'system') return 'cli-line-system';
    if (text.includes('description') || text.includes('ip address')) return 'cli-line-desc';
    if (text.includes('exit') || text.includes('end') || text.includes('shutdown')) return 'cli-line-error';
    return 'cli-line-output';
  };

  const handleCopy = () => {
    const fullText = lines.map((l) => l.text).join('\n');
    navigator.clipboard.writeText(fullText);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInput(text);
      }
    } catch {
      // Ignore clipboard read error
    }
  };

  const quickSend = (cmd: string) => {
    onCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <div className="pt-cli-modal">
      {/* Modal Header */}
      <div className="pt-cli-modal-header">
        <div className="pt-cli-modal-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--cisco-cyan)" strokeWidth="2.5">
            <rect x="2" y="2" width="20" height="20" rx="4" />
            <path d="M7 10l3 3-3 3" />
            <line x1="13" y1="16" x2="17" y2="16" />
          </svg>
          <span>{cliState.hostname || 'HQ-CORE-RTR-01'}</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>
            ({cliState.mode})
          </span>
        </div>

        <div className="pt-cli-modal-actions">
          <button className="pt-cli-icon-btn" onClick={handleCopy} title="Copy Console Output">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          </button>
          {onClose && (
            <button className="pt-cli-icon-btn" onClick={onClose} title="Close Console">
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Modal Tabs */}
      <div className="pt-cli-modal-nav">
        <div
          className={`pt-cli-nav-item ${activeTab === 'physical' ? 'active' : ''}`}
          onClick={() => setActiveTab('physical')}
        >
          Physical
        </div>
        <div
          className={`pt-cli-nav-item ${activeTab === 'config' ? 'active' : ''}`}
          onClick={() => setActiveTab('config')}
        >
          Config
        </div>
        <div
          className={`pt-cli-nav-item ${activeTab === 'cli' ? 'active' : ''}`}
          onClick={() => setActiveTab('cli')}
        >
          CLI
        </div>
        <div
          className={`pt-cli-nav-item ${activeTab === 'attributes' ? 'active' : ''}`}
          onClick={() => setActiveTab('attributes')}
        >
          Attributes
        </div>
      </div>

      {/* Terminal Screen Wrapper */}
      <div className="pt-cli-screen-wrapper">
        <div className="pt-cli-subtitle">IOS Command Line Interface</div>

        {/* Scrollable Screen */}
        <div
          className="pt-cli-screen"
          ref={screenRef}
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line, i) => {
            if (line.type === 'input') {
              const parts = line.text.split(' ');
              const promptText = parts[0] || '';
              const cmdText = parts.slice(1).join(' ');
              return (
                <div key={i} style={{ margin: '1px 0' }}>
                  <span className="cli-line-prompt">{promptText}</span>{' '}
                  <span className="cli-line-cmd">{cmdText}</span>
                </div>
              );
            }
            return (
              <div key={i} className={getLineClass(line.type, line.text)}>
                {line.text}
              </div>
            );
          })}
        </div>

        {/* Console Input Row */}
        <div className="pt-cli-input-box">
          <span className="pt-cli-prompt">{prompt}</span>
          <input
            ref={inputRef}
            className="pt-cli-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type Cisco command..."
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>

      {/* Footer with Quick Shortcut Chips & Actions */}
      <div className="pt-cli-footer">
        <div className="pt-cli-shortcuts">
          <button className="pt-chip-btn" onClick={() => quickSend('enable')}>en</button>
          <button className="pt-chip-btn" onClick={() => quickSend('configure terminal')}>conf t</button>
          <button className="pt-chip-btn" onClick={() => quickSend('show running-config')}>sh run</button>
          <button className="pt-chip-btn" onClick={() => quickSend('show ip interface brief')}>sh ip int br</button>
          <button className="pt-chip-btn" onClick={() => quickSend('exit')}>exit</button>
        </div>

        <div className="pt-cli-actions">
          <button className="pt-pill-btn-sm" onClick={handleCopy}>Copy</button>
          <button className="pt-pill-btn-sm" onClick={handlePaste}>Paste</button>
        </div>
      </div>
    </div>
  );
}
