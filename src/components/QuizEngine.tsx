import React, { useState } from 'react';
import type { QuizQuestion } from '../types';

interface QuizEngineProps {
  questions: QuizQuestion[];
  moduleId: number;
  onAnswer: (questionId: string, correct: boolean) => void;
  previousScores: { questionId: string; correct: boolean }[];
}

export default function QuizEngine({
  questions,
  moduleId,
  onAnswer,
  previousScores,
}: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  const question = questions[currentIndex];

  if (currentIndex >= questions.length) {
    const correctCount = questions.filter(
      (q) => selectedOptions[q.id] === q.correctIndex
    ).length;

    return (
      <div className="pt-quiz-box" style={{ textAlign: 'center', padding: '48px 32px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏆</div>
        <h2 className="font-display" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-pure)', marginBottom: '8px' }}>
          Module Quiz Completed!
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '24px' }}>
          You scored <strong style={{ color: 'var(--neon-green)' }}>{correctCount}</strong> out of {questions.length} questions correctly.
        </p>
        <button
          className="btn-cisco-pill btn-cisco-neon"
          onClick={() => {
            setCurrentIndex(0);
            setSelectedOptions({});
          }}
        >
          Retake CCNA Quiz
        </button>
      </div>
    );
  }

  const hasAnswered = selectedOptions[question.id] !== undefined;
  const isCorrect = selectedOptions[question.id] === question.correctIndex;

  const handleSelect = (idx: number) => {
    if (hasAnswered) return;
    const correct = idx === question.correctIndex;
    setSelectedOptions({ ...selectedOptions, [question.id]: idx });
    onAnswer(question.id, correct);
  };

  return (
    <div className="pt-quiz-box">
      {/* Quiz Progress & Topic Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="btn-cisco-pill btn-cisco-ghost" style={{ padding: '3px 10px', fontSize: '11px' }}>
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
          TOPIC: {question.topic.toUpperCase()}
        </span>
      </div>

      {/* Question Heading */}
      <h3 className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-pure)', marginBottom: '24px', lineHeight: 1.4 }}>
        {question.question}
      </h3>

      {/* Option Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
        {question.options.map((opt, idx) => {
          let stateClass = '';
          if (hasAnswered) {
            if (idx === question.correctIndex) stateClass = 'correct';
            else if (idx === selectedOptions[question.id]) stateClass = 'incorrect';
          } else if (selectedOptions[question.id] === idx) {
            stateClass = 'selected';
          }

          return (
            <div
              key={idx}
              className={`pt-quiz-option ${stateClass}`}
              onClick={() => handleSelect(idx)}
            >
              <div className="pt-quiz-letter">{String.fromCharCode(65 + idx)}</div>
              <div style={{ flex: 1 }}>{opt}</div>
            </div>
          );
        })}
      </div>

      {/* Instant Explanation Box */}
      {hasAnswered && (
        <div
          style={{
            background: isCorrect ? 'rgba(0, 229, 117, 0.08)' : 'rgba(255, 71, 102, 0.08)',
            borderLeft: `3px solid ${isCorrect ? 'var(--neon-green)' : 'var(--neon-coral)'}`,
            padding: '14px 16px',
            borderRadius: '10px',
            marginBottom: '24px',
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '12px', color: isCorrect ? 'var(--neon-green)' : 'var(--neon-coral)', marginBottom: '4px' }}>
            {isCorrect ? '✓ CORRECT ANSWER' : '✗ INCORRECT'}
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {question.explanation}
          </p>
        </div>
      )}

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          className="btn-cisco-pill btn-cisco-ghost"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => i - 1)}
          style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
        >
          ← Previous
        </button>

        <button
          className="btn-cisco-pill btn-cisco-primary"
          disabled={!hasAnswered}
          onClick={() => setCurrentIndex((i) => i + 1)}
          style={{ opacity: !hasAnswered ? 0.4 : 1 }}
        >
          {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question →'}
        </button>
      </div>
    </div>
  );
}
