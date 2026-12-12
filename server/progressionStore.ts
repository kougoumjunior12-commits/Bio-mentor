import fs from 'node:fs/promises';
import path from 'node:path';
import type { ProgressionEntry } from '../src/utils/academie.ts';
import {
  toggleCompletedDay,
  type ActionPlan,
  type DailyCompletionRecord,
} from '../src/utils/dailyPlan.ts';

const PROGRESSION_FILE = path.resolve(process.cwd(), 'progression_etudiant.json');
const STUDY_PLAN_FILE = path.resolve(process.cwd(), 'plan_action.json');

export interface StudyPlanState {
  plan: ActionPlan | null;
  dailyCompletions: DailyCompletionRecord[];
}

export async function loadProgression(): Promise<ProgressionEntry[]> {
  try {
    const raw = await fs.readFile(PROGRESSION_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ProgressionEntry[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

export async function saveProgressionEntry(entry: ProgressionEntry): Promise<ProgressionEntry[]> {
  const existing = await loadProgression();
  const updated = [entry, ...existing];
  await fs.writeFile(PROGRESSION_FILE, JSON.stringify(updated, null, 2), 'utf-8');
  return updated;
}

export async function clearProgression(): Promise<void> {
  await fs.writeFile(PROGRESSION_FILE, '[]', 'utf-8');
}

export async function loadStudyPlanState(): Promise<StudyPlanState> {
  try {
    const raw = await fs.readFile(STUDY_PLAN_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StudyPlanState>;
    return {
      plan: parsed.plan ?? null,
      dailyCompletions: Array.isArray(parsed.dailyCompletions) ? parsed.dailyCompletions : [],
    };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return { plan: null, dailyCompletions: [] };
    }
    throw err;
  }
}

async function writeStudyPlanState(state: StudyPlanState): Promise<void> {
  await fs.writeFile(STUDY_PLAN_FILE, JSON.stringify(state, null, 2), 'utf-8');
}

export async function saveActionPlan(plan: ActionPlan): Promise<StudyPlanState> {
  const state = await loadStudyPlanState();
  const next: StudyPlanState = {
    ...state,
    plan,
  };
  await writeStudyPlanState(next);
  return next;
}

export async function togglePlanDay(jour: number): Promise<StudyPlanState> {
  const state = await loadStudyPlanState();
  if (!state.plan) {
    return state;
  }
  const nextPlan: ActionPlan = {
    ...state.plan,
    completedDays: toggleCompletedDay(state.plan.completedDays, jour),
  };
  const next: StudyPlanState = {
    ...state,
    plan: nextPlan,
  };
  await writeStudyPlanState(next);
  return next;
}

export async function clearActionPlan(): Promise<StudyPlanState> {
  const state = await loadStudyPlanState();
  const next: StudyPlanState = {
    ...state,
    plan: null,
  };
  await writeStudyPlanState(next);
  return next;
}

export async function markDailyCourseCompleted(
  record: DailyCompletionRecord
): Promise<StudyPlanState> {
  const state = await loadStudyPlanState();
  const filtered = state.dailyCompletions.filter((r) => r.dateKey !== record.dateKey);
  const next: StudyPlanState = {
    ...state,
    dailyCompletions: [record, ...filtered],
  };
  await writeStudyPlanState(next);
  return next;
}
