import React, { useState, useEffect } from 'react';
import type { LabTask, CliState } from '../types';

interface TaskChecklistProps {
  tasks: LabTask[];
  cliState: CliState;
  completedTaskIds: string[];
  onTaskComplete: (taskId: string, xp: number) => void;
}

export default function TaskChecklist({
  tasks,
  cliState,
  completedTaskIds,
  onTaskComplete,
}: TaskChecklistProps) {
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  useEffect(() => {
    tasks.forEach((task) => {
      if (!completedTaskIds.includes(task.id)) {
        if (task.check(cliState)) {
          onTaskComplete(task.id, task.xp);
        }
      }
    });
  }, [cliState, tasks, completedTaskIds, onTaskComplete]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {tasks.map((task) => {
        const isCompleted = completedTaskIds.includes(task.id);
        const isExpanded = expandedTask === task.id;

        return (
          <div
            key={task.id}
            className={`pt-task-row ${isCompleted ? 'completed' : ''}`}
            onClick={() => {
              if (!isCompleted) {
                setExpandedTask(isExpanded ? null : task.id);
              }
            }}
          >
            <div className="pt-task-header">
              <div className="pt-task-left">
                <div className="pt-task-check-circle">{isCompleted ? '✓' : ''}</div>
                <span className="pt-task-name">{task.title}</span>
              </div>
              <span className="pt-task-xp">+{task.xp} XP</span>
            </div>

            {isExpanded && !isCompleted && (
              <div className="pt-task-hint-box">
                <strong>💡 Verification Hint:</strong> {task.hint}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
