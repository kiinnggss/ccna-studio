/* ============================================================
   CCNA Studio — Progress Persistence Store
   localStorage-backed save/restore with migration support.
   ============================================================ */

import type { AppProgress, ModuleProgress } from './types';

const STORAGE_KEY = 'ccna-studio-progress';
const STORAGE_VERSION = 1;

function createDefaultModuleProgress(moduleId: number): ModuleProgress {
  return {
    moduleId,
    completedTaskIds: [],
    quizScores: [],
    lastAccessed: Date.now(),
    textbookScrollPos: 0,
  };
}

export function createDefaultProgress(): AppProgress {
  return {
    modules: {},
    totalXp: 0,
    currentModuleId: 0,
    subnetProblemsCompleted: 0,
    subnetProblemsCorrect: 0,
    examSimScores: [],
    lastSaved: Date.now(),
  };
}

export function loadProgress(): AppProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();

    const data = JSON.parse(raw);
    if (data.version !== STORAGE_VERSION) {
      // Future: add migration logic here
      return createDefaultProgress();
    }
    return data.progress as AppProgress;
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: AppProgress): void {
  try {
    progress.lastSaved = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: STORAGE_VERSION,
      progress,
    }));
  } catch (e) {
    console.warn('[CCNA Studio] Failed to save progress:', e);
  }
}

export function getModuleProgress(progress: AppProgress, moduleId: number): ModuleProgress {
  if (!progress.modules[moduleId]) {
    progress.modules[moduleId] = createDefaultModuleProgress(moduleId);
  }
  return progress.modules[moduleId];
}

export function markTaskComplete(progress: AppProgress, moduleId: number, taskId: string, xp: number): AppProgress {
  const mod = getModuleProgress(progress, moduleId);
  if (!mod.completedTaskIds.includes(taskId)) {
    mod.completedTaskIds.push(taskId);
    progress.totalXp += xp;
  }
  mod.lastAccessed = Date.now();
  return { ...progress };
}

export function recordQuizAnswer(progress: AppProgress, moduleId: number, questionId: string, correct: boolean): AppProgress {
  const mod = getModuleProgress(progress, moduleId);
  const existing = mod.quizScores.findIndex(q => q.questionId === questionId);
  if (existing >= 0) {
    mod.quizScores[existing].correct = correct;
  } else {
    mod.quizScores.push({ questionId, correct });
  }
  mod.lastAccessed = Date.now();
  return { ...progress };
}

export function getModuleCompletionPercent(progress: AppProgress, moduleId: number, totalTasks: number): number {
  if (totalTasks === 0) return 0;
  const mod = getModuleProgress(progress, moduleId);
  return Math.round((mod.completedTaskIds.length / totalTasks) * 100);
}

export function getOverallCompletionPercent(progress: AppProgress, moduleTaskCounts: Record<number, number>): number {
  let total = 0;
  let done = 0;
  for (const [id, count] of Object.entries(moduleTaskCounts)) {
    total += count;
    const mod = progress.modules[Number(id)];
    if (mod) done += mod.completedTaskIds.length;
  }
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

export function recordSubnetResult(progress: AppProgress, correct: boolean): AppProgress {
  progress.subnetProblemsCompleted++;
  if (correct) progress.subnetProblemsCorrect++;
  return { ...progress };
}

export function resetProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}
