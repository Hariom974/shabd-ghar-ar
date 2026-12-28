# Shabd Ghar — शब्द घर

**Your room is your Hindi teacher.**

A SPECS Lens for [Learn AR with SPECS](https://learn-specs.devpost.com/) (Round 3, deadline 26 Jan 2027 03:30 IST): Hindi–English word cards placed spatially on the real objects they name. Look to focus, pinch to flip, quiz mode asks "Where is *window*?" — answer by looking and pinching. Thirty word pairs, streaks, one word per card, no floating panels.

## Status — read this first
Prepared by Muse (AI assistant) in advance: design brief, TypeScript logic, web preview, submission drafts. **The Lens itself is built on the entrant's PC** with Lens Studio 5.25 + CLAD + the Devpost Learn skill pack, as the rules require. `devpost/design-brief.md` here is the prepared starting brief; the skill pack's `plan-lens` interview on the PC produces the final planning doc that ships in the repo. Scripts in `Assets/Scripts/` are reference logic, untested inside Lens Studio until CLAD adapts them.

## Layout
```
devpost/design-brief.md        planning brief (skill-pack structure)
Assets/Scripts/WordData.ts     30 Hindi-English pairs
Assets/Scripts/QuizMachine.ts  quiz state machine (pure logic)
Assets/Scripts/ShabdGhar.ts    card placement, focus, flip, design tokens
web-preview/index.html         browser concept preview (aid only, not the Lens)
BOSS-PC-STEPS.md               step-by-step PC setup in Hinglish
submission/                    Devpost draft, video script, thumbnail
```

## Design
Warm ivory, espresso ink, deep green accent, saffron for the quiz prompt only. One word per card, transliteration small, one example line. No emoji, no gradients — clean and quiet, so the room does the teaching.
