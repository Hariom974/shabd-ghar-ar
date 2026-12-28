# Shabd Ghar — Design Brief

> **Honesty note:** The official Devpost Learn skill pack (`npx skills add challengepost/learn-specs --all -y`, skill `plan-lens`) writes `devpost/design-brief.md` after a 20–30 minute interview inside the Lens Studio project folder on the entrant's PC. This file was prepared by Muse in advance, following the same structure and purpose (a brief CLAD can build from), so the interview on Boss's PC goes fast and nothing is forgotten. **On the PC, still run `plan-lens` for real** and let it overwrite/extend this file — the rules require planning with the skill pack, and the repo must contain the docs it writes. Sources: github.com/challengepost/learn-specs, learn-specs.devpost.com/resources (checked 28 Dec 2026).

## Concept in one line
Your room becomes your Hindi teacher: word cards live on the real objects they name — pinch to flip, look to answer.

## Who it is for
Beginners learning Hindi (or Hindi speakers learning English) who forget flashcards because the words have no place in their life. Shabd Ghar = "word house": every word gets a home in your actual home.

## The experience (60 seconds)
1. Lens starts. Six clean cards appear around the room at real places: door, window, chair, table, book shelf, kitchen corner. Each card shows one Hindi word in Devanagari, large.
2. Look at a card — it becomes the one focused card: it lifts, gains a focus ring, shows transliteration ("darwaza"), and carries the progress dots underneath. The other five dim and shrink back.
3. Pinch — the card flips to English ("door") with a small example line. Pinch again — flips back.
4. Quiz mode: a prompt appears low-centre in view — "Where is *window*?" Look at the right card and pinch. Correct: card glows green, streak +1 shown at the focused card (never a corner HUD). Wrong: soft shake, try again.
5. After 6 correct, a quiet summary: streak, words mastered, "kal phir milte hain" (see you tomorrow).

## Winning-Lens principles — how Shabd Ghar maps to each
Boss's direction from the hackathon guidance video: a winning Lens is not a floating website. Each principle below is a build rule, not a slogan — if a feature breaks one, cut the feature.

### 1. Anchor information on the physical thing it is about
The word *दरवाज़ा* lives on the door, *खिड़की* on the window, *मेज़* on the table. The card never floats in a panel, menu, or HUD — its meaning *is* its location, and the room becomes a memory palace (the oldest memory technique, made literal). Build rule: every card is anchored to its object with a small anchor point; moving the card away from the object for layout convenience is not allowed. The web preview mirrors this: illustrated furniture with cards pinned to each object by a connector dot/line.

### 2. Combine all three: shares your view, draws in the world, leaves the body free
- **Shares your view:** someone standing next to you sees you look at the door and pinch — they instantly understand what you are learning, no screen to peer at.
- **Draws in the world:** cards sit at real places at eye height, billboarded, with depth — they belong to the room, not to a rectangle.
- **Leaves the body free:** gaze is the cursor, pinch is the click. Targets are big and forgiving (~28 cm cards, generous pinch radius) so a learner can play while cooking, holding chai, or walking through the room. No phone, no typing, no precise pointing. Build rule: one gesture only (pinch); if an interaction needs a second gesture or a small target, redesign it.

### 3. Sparse UI — never show everything at once, keep UI where the user already looks
One card is in focus at a time (nearest gaze centre): it lifts, gains a focus ring, and shows its transliteration. The other five stay quiet — smaller, dimmed, word only. There is **no corner HUD**: no score in a corner, no menu bar, no persistent panels. Progress and streak are integrated at the point of focus — a small dot row / streak chip attached under the focused card, and the quiz prompt sits low-centre where the eyes already are. The summary appears only at the end, then disappears. Build rule: at any moment the user sees one word, one prompt at most, and one small progress cue — nothing else competes for attention.

### 4. Genuinely useful, repeat-use — better than the laptop version
A laptop flashcard app can show दरवाज़ा; it cannot put दरवाज़ा *on your door*, where you will see it twenty times a day. That placement is the product: words are rehearsed in the exact context where they are used, in 60-second sessions that fit real life (waiting for chai, entering the kitchen). Repeat-use loop: daily word, streak, words-mastered that persist, quiz rounds that rotate the wider 30-word set through the same six anchors, and levels (Level 1 · Ghar → Level 2 · Bazaar) that unlock new word sets for new places. If it would work just as well on a laptop, it does not belong in the Lens.

### 5. Mock recognition — assume the object is already recognized, build the experience on that
Shabd Ghar does not claim computer-vision object detection. For the hackathon build, anchors are pre-placed at fixed offsets around the start position (door ahead-left, window ahead-right, chair left, table centre-low, shelf right, kitchen behind-right) — we *assume* recognition already happened and spend all build effort on the learning experience that sits on top of it. This is honest in the submission copy ("objects are assumed recognized") and future-proof: if real recognition arrives later, only the anchor source changes; cards, quiz, streak, and levels stay exactly as designed. Build rule: never block the experience on recognition tech; mock the anchor, perfect the interaction.

## Spatial layout
- Cards anchored at fixed offsets around the start position (preview-friendly): door ahead-left, window ahead-right, chair left, table centre-low, shelf right, kitchen behind-right. In preview, the camera can be moved to see all six.
- Card size ~28 cm wide — a big, forgiving pinch target — at eye height (1.4–1.6 m), billboarded toward the user with a slight tilt.
- One card is "focused" at a time (the one nearest gaze centre): scaled up ~10%, full opacity, focus ring, progress/streak chip attached beneath it. Others stay quiet: smaller and dimmed (~60% opacity). Focus moves with gaze; after mastering a word in Learn, focus guides to the next unmastered card.

## Interactions
| Action | Result |
|---|---|
| Look at card | It becomes the focused card: focus ring, transliteration fades in, others dim |
| Pinch anywhere on the big card target | Counts — no precise pointing needed |
| Pinch on focused card | Flip Hindi ↔ English (0.45 s ease) |
| Pinch on quiz prompt / long look at prompt | Start quiz |
| Pinch correct card in quiz | Green glow, streak +1, next word |
| Pinch wrong card | Soft shake, no penalty text |
| Quiz complete | Summary card, streak saved |

## Design system
- Palette: warm ivory card `#FFF9F0`, ink `#2B2118`, deep green accent `#1E5B3F`, saffron `#E08A2E` sparingly (quiz prompt only).
- Type: one Devanagari-friendly sans, word at large size, transliteration small caps below. No paragraphs anywhere.
- Motion: flip 0.45 s ease-out, focus lift 4 cm, glow pulse on correct. Respect reduced motion where the platform allows.
- No emoji, no gradients, hairline border, soft shadow — clean and professional.

## Content
30 Hindi–English pairs in `Assets/Scripts/WordData.ts` (home objects first, then daily words), each with Devanagari, transliteration, English, one short example. Six "room" words are placed spatially; the rest rotate in quiz rounds.

## Build plan (CLAD, on Boss's PC)
1. SPECS Base Template project in Lens Studio 5.25, agent started in project folder, CLAD installed, skill pack installed, `plan-lens` run (this brief as the starting answers).
2. Fresh chat: "Read devpost/design-brief.md and build it for SPECS. Follow the brief closely. Get the basic flow working first, then add detail. Write and run LEAF tests for each done criterion, and tell me which pass."
3. Use the prepared TypeScript in `Assets/Scripts/` as reference logic (word data, quiz state machine, placement) — CLAD may adapt it to the real project structure.
4. Iterate in preview: card readability, flip feel, quiz flow.

## Done criteria (for LEAF tests)
- [ ] Six cards visible in preview at distinct room positions.
- [ ] Focus state changes with gaze/camera direction; exactly one card is focused, the rest dimmed/smaller.
- [ ] No corner HUD: progress/streak appear only at the focused card / low-centre prompt.
- [ ] Anchors are pre-placed (mock recognition) and submission copy says so honestly.
- [ ] Pinch (or preview click) flips the focused card both ways.
- [ ] Quiz prompts a word; correct pinch increments streak; wrong pinch does not.
- [ ] Quiz completes after 6 correct and shows summary.
- [ ] No card shows more than word + transliteration + one example line.

## Testing
- Preview test each done criterion; record the <2-minute video from the preview.
- Check Devanagari renders correctly in Lens Studio text (font support) — fallback: transliteration-first cards if glyphs fail.

## Risks
- Devanagari font support in Lens Studio text components — verify first; fallback ready.
- Pinch simulation in preview — use preview click/gaze as the documented equivalent.
- CLAD/skill-pack setup on Boss's PC is the critical path; start early.
