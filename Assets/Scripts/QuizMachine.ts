// Shabd Ghar — quiz state machine (pure logic, no Lens Studio imports)
// Kept dependency-free so it can be unit-tested anywhere and dropped into
// a Lens Studio script component by CLAD on Boss's PC. Untested in Lens Studio.

import { WordPair } from "./WordData";

export type QuizPhase = "idle" | "asking" | "correct" | "complete";

export interface QuizState {
  phase: QuizPhase;
  round: WordPair[];      // words in this quiz, in order
  index: number;          // current question
  streak: number;         // consecutive correct answers
  bestStreak: number;
  mastered: string[];     // word ids answered correctly
}

export function startQuiz(words: WordPair[], count = 6, shuffle = true): QuizState {
  const pool = [...words];
  if (shuffle) {
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }
  return {
    phase: "asking",
    round: pool.slice(0, Math.min(count, pool.length)),
    index: 0,
    streak: 0,
    bestStreak: 0,
    mastered: [],
  };
}

export function currentPrompt(state: QuizState): string | null {
  if (state.phase !== "asking") return null;
  const word = state.round[state.index];
  return word ? `Where is "${word.english}"?` : null;
}

/** Answer by selecting a card's word id. Returns the next state. */
export function answer(state: QuizState, selectedId: string): QuizState {
  if (state.phase !== "asking") return state;
  const target = state.round[state.index];
  if (!target) return { ...state, phase: "complete" };

  if (selectedId !== target.id) {
    // Wrong card: soft feedback only, streak resets, same question stays.
    return { ...state, streak: 0 };
  }

  const streak = state.streak + 1;
  const nextIndex = state.index + 1;
  const done = nextIndex >= state.round.length;
  return {
    ...state,
    phase: done ? "complete" : "asking",
    index: nextIndex,
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
    mastered: [...state.mastered, target.id],
  };
}

export function summary(state: QuizState): string {
  return `${state.mastered.length} words mastered · best streak ${state.bestStreak}`;
}
