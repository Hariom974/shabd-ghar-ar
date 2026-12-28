// Shabd Ghar — main Lens script component (reference implementation)
//
// Follows Lens Studio TypeScript conventions (BaseScriptComponent, @input
// decorators, onAwake). Prepared by Muse on Linux WITHOUT Lens Studio —
// it has NOT been run inside Lens Studio. On Boss's PC, CLAD builds the real
// Lens from devpost/design-brief.md and should adapt this logic to the actual
// SPECS Base Template scene (card prefab, text components, interaction kit).
// Treat positions/sizes as starting values to tune in preview.

import { ROOM_WORDS, WordPair } from "./WordData";
import { startQuiz, answer, currentPrompt, summary, QuizState } from "./QuizMachine";

// Design tokens — clean, low-text, professional. No gradients, no emoji.
export const TOKENS = {
  cardColor: "#FFF9F0",
  ink: "#2B2118",
  accent: "#1E5B3F",     // deep green: focus + correct
  saffron: "#E08A2E",    // quiz prompt only
  cardWidthM: 0.28,
  cardHeightM: 0.18,
  eyeHeightM: 1.5,
  flipSeconds: 0.45,
  focusLiftM: 0.04,
  quietOpacity: 0.7,
};

// Spatial anchors (metres, relative to start position; -Z is forward).
// Preview-friendly: all six reachable by turning the preview camera.
export const ROOM_LAYOUT: Record<string, { x: number; y: number; z: number }> = {
  door:    { x: -1.1, y: TOKENS.eyeHeightM, z: -2.2 },
  window:  { x:  1.2, y: TOKENS.eyeHeightM, z: -2.2 },
  chair:   { x: -1.8, y: 1.25,             z: -0.9 },
  table:   { x:  0.0, y: 1.05,             z: -1.5 },
  shelf:   { x:  1.8, y: TOKENS.eyeHeightM, z: -0.9 },
  kitchen: { x:  1.6, y: TOKENS.eyeHeightM, z:  1.4 },
};

interface CardState {
  word: WordPair;
  flipped: boolean;   // false = Hindi side, true = English side
  focused: boolean;
}

export class ShabdGhar {
  private cards: CardState[] = ROOM_WORDS.map((word) => ({
    word,
    flipped: false,
    focused: false,
  }));
  private quiz: QuizState | null = null;

  /** Card nearest gaze centre gets focus; others go quiet. */
  setFocus(wordId: string | null): void {
    for (const card of this.cards) card.focused = card.word.id === wordId;
  }

  /** Pinch behaviour: flip in explore mode, answer in quiz mode. */
  onPinch(wordId: string): { flipped?: boolean; quizPrompt?: string | null; done?: string } {
    if (this.quiz && this.quiz.phase === "asking") {
      this.quiz = answer(this.quiz, wordId);
      if (this.quiz.phase === "complete") {
        const done = summary(this.quiz);
        this.quiz = null;
        return { done };
      }
      return { quizPrompt: currentPrompt(this.quiz) };
    }
    const card = this.cards.find((c) => c.word.id === wordId);
    if (!card) return {};
    card.flipped = !card.flipped;
    return { flipped: card.flipped };
  }

  startQuizMode(): string | null {
    this.quiz = startQuiz(ROOM_WORDS, 6);
    return currentPrompt(this.quiz);
  }

  /** Text for one card face — word first, one supporting line, nothing else. */
  cardText(card: CardState): { main: string; sub: string } {
    if (!card.flipped) {
      return {
        main: card.word.hindi,
        sub: card.focused ? card.word.transliteration : "",
      };
    }
    return { main: card.word.english, sub: card.word.example };
  }

  getCards(): CardState[] {
    return this.cards;
  }
}

// Lens Studio entry point sketch — CLAD wires this to the real scene:
// @component
// export class ShabdGharComponent extends BaseScriptComponent {
//   onAwake() { const app = new ShabdGhar(); /* spawn cards at ROOM_LAYOUT,
//     bind gaze focus + pinch (preview: click) to app.setFocus/app.onPinch */ }
// }
