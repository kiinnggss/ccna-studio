import React, { useState, useEffect } from 'react';

interface SubnetTrainerProps {
  onResult: (correct: boolean) => void;
  stats: { completed: number; correct: number };
}

export default function SubnetTrainer({ onResult, stats }: SubnetTrainerProps) {
  const [problem, setProblem] = useState<{
    text: string;
    answer: string;
    explanation: string;
  } | null>(null);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const generateProblem = () => {
    const types = [0, 1, 2, 3];
    const type = types[Math.floor(Math.random() * types.length)];

    // Generate random IP and prefix
    const ipParts = [
      Math.floor(Math.random() * 223) + 1,
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256),
      Math.floor(Math.random() * 256),
    ];
    const prefix = Math.floor(Math.random() * 22) + 8; // /8 to /29

    const ipInt = (ipParts[0] << 24) | (ipParts[1] << 16) | (ipParts[2] << 8) | ipParts[3];
    const maskInt = ~((1 << (32 - prefix)) - 1);

    const netInt = ipInt & maskInt;
    const netParts = [
      (netInt >>> 24) & 255,
      (netInt >>> 16) & 255,
      (netInt >>> 8) & 255,
      netInt & 255,
    ];
    const netStr = netParts.join('.');

    const bcastInt = netInt | ~maskInt;
    const bcastParts = [
      (bcastInt >>> 24) & 255,
      (bcastInt >>> 16) & 255,
      (bcastInt >>> 8) & 255,
      bcastInt & 255,
    ];
    const bcastStr = bcastParts.join('.');

    const hosts = Math.pow(2, 32 - prefix) - 2;

    const maskParts = [
      (maskInt >>> 24) & 255,
      (maskInt >>> 16) & 255,
      (maskInt >>> 8) & 255,
      maskInt & 255,
    ];
    const maskStr = maskParts.join('.');
    const ipStr = ipParts.join('.');

    if (type === 0) {
      setProblem({
        text: `Given IP ${ipStr}/${prefix}, what is the Network ID (Subnet Address)?`,
        answer: netStr,
        explanation: `With a /${prefix} mask (${maskStr}), performing a bitwise AND between the IP and mask yields network ID ${netStr}.`,
      });
    } else if (type === 1) {
      setProblem({
        text: `Given IP ${ipStr}/${prefix}, how many usable host addresses are available?`,
        answer: hosts.toString(),
        explanation: `With /${prefix}, there are 32 - ${prefix} = ${32 - prefix} host bits. Usable hosts = 2^${32 - prefix} - 2 = ${hosts}.`,
      });
    } else if (type === 2) {
      setProblem({
        text: `What is the dotted decimal subnet mask for prefix /${prefix}?`,
        answer: maskStr,
        explanation: `A /${prefix} CIDR prefix has ${prefix} contiguous binary 1s, which equals ${maskStr}.`,
      });
    } else if (type === 3) {
      setProblem({
        text: `What is the broadcast address for subnet ${netStr}/${prefix}?`,
        answer: bcastStr,
        explanation: `Setting all ${32 - prefix} host bits to 1 on network ${netStr} produces broadcast address ${bcastStr}.`,
      });
    }

    setInput('');
    setStatus('idle');
  };

  useEffect(() => {
    generateProblem();
  }, []);

  const checkAnswer = () => {
    if (!problem || status !== 'idle') return;
    const isCorrect = input.trim() === problem.answer;
    setStatus(isCorrect ? 'correct' : 'incorrect');
    onResult(isCorrect);
  };

  if (!problem) return null;

  return (
    <div className="pt-subnet-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-pure)' }}>
            ⚡ IPv4 Subnet Cyber Drill
          </h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Rapid mental math drills for CCNA 200-301 subnetting speed
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="cisco-xp-badge" style={{ color: 'var(--neon-green)', borderColor: 'rgba(0,229,117,0.3)', background: 'rgba(0,229,117,0.1)' }}>
            {stats.correct} / {stats.completed} Correct
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--surface-terminal)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-subtle)', marginBottom: '24px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--cisco-cyan)', marginBottom: '6px' }}>
          PROBLEM SCENARIO
        </div>
        <div className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-pure)', lineHeight: 1.4 }}>
          {problem.text}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <input
          className={`pt-subnet-input-field ${status}`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') checkAnswer();
          }}
          disabled={status !== 'idle'}
          placeholder="e.g. 192.168.1.0 or 254"
          autoFocus
        />
        <button
          className="btn-cisco-pill btn-cisco-neon"
          onClick={checkAnswer}
          disabled={status !== 'idle' || !input.trim()}
          style={{ opacity: status !== 'idle' || !input.trim() ? 0.5 : 1, padding: '0 24px' }}
        >
          Check Answer
        </button>
      </div>

      {status !== 'idle' && (
        <div
          style={{
            background: status === 'correct' ? 'rgba(0, 229, 117, 0.08)' : 'rgba(255, 71, 102, 0.08)',
            borderLeft: `3px solid ${status === 'correct' ? 'var(--neon-green)' : 'var(--neon-coral)'}`,
            padding: '16px',
            borderRadius: '10px',
            marginBottom: '20px',
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '13px', color: status === 'correct' ? 'var(--neon-green)' : 'var(--neon-coral)', marginBottom: '4px' }}>
            {status === 'correct' ? '✓ CORRECT CALCULATION (+15 XP)' : `✗ INCORRECT — Correct Answer: ${problem.answer}`}
          </div>
          <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>{problem.explanation}</p>
        </div>
      )}

      {status !== 'idle' && (
        <button className="btn-cisco-pill btn-cisco-primary" onClick={generateProblem}>
          Next Scenario →
        </button>
      )}
    </div>
  );
}
