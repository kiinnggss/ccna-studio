import React, { useEffect, useRef } from 'react';
import type { LessonSection } from '../types';

interface LessonViewProps {
  sections: LessonSection[];
  onScrollPos?: (pos: number) => void;
  initialScrollPos?: number;
}

export default function LessonView({
  sections,
  onScrollPos,
  initialScrollPos,
}: LessonViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && initialScrollPos !== undefined) {
      containerRef.current.scrollTop = initialScrollPos;
    }
  }, [initialScrollPos]);

  const handleScroll = () => {
    if (containerRef.current && onScrollPos) {
      onScrollPos(containerRef.current.scrollTop);
    }
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="pt-lesson-article"
    >
      {sections.map((section) => (
        <section key={section.id} id={section.id} style={{ marginBottom: '32px' }}>
          <div dangerouslySetInnerHTML={{ __html: section.content }} />
        </section>
      ))}
    </div>
  );
}
