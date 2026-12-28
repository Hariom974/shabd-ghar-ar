# Boss, aapke PC par steps — Shabd Ghar (Learn AR with SPECS)

Deadline: **26 January 2027, subah 3:30 IST** (25 Jan shaam tak submit karna hai).
Prize: $1,250 / $750 / $500. Glasses nahi chahiye — sab Lens Studio preview mein chalega.

Links official pages se verify kiye hain (28 Dec 2026):
- Hackathon + Quick Start: https://learn-specs.devpost.com/resources
- Skill pack repo: https://github.com/challengepost/learn-specs
- CLAD setup guide: https://developers.specs.com/docs/clad
- Lens Studio download: https://lensstudio.com/download/v5-25-0 (ya ar.snap.com/download)

---

## Step 0 — PC check (5 minute)
- Windows 11 (64-bit) aur kam se kam 8 GB RAM chahiye.
- Nahi pata? Settings → System → About mein dikh jayega. Screenshot Muse ko bhej do.

## Step 1 — Install karo (30–45 minute)
1. **Lens Studio 5.25** — upar wale link se download, install, free Snap/SPECS developer account se sign in.
   - Sign-in atke toh 5.23.2 version try karo (hackathon page yahi kehta hai).
2. **Node.js** (LTS) — nodejs.org se.
3. **Git** — git-scm.com se.
4. **Coding agent** — Claude Code / Codex / Cursor mein se ek. Ye sabse zaroori hai: skill pack aur CLAD isi mein chalte hain. Kaun sa hai aapke paas, Muse ko batao — nahi hai toh pehle ye decide karenge.

## Step 2 — Project banao (10 minute)
1. Lens Studio kholo → **SPECS** chuno → **Base Template**.
2. **File → Save As** → naam do `shabd-ghar`. Lens Studio ek folder banayega (usme `.esproj` file hogi).
3. Lens Studio **khula rakho** — agent ka connection (Lens Studio MCP) wahi se banta hai.

## Step 3 — Agent + CLAD + skill pack (20–30 minute)
1. Project folder mein terminal kholo, apna coding agent wahi se start karo.
2. **CLAD install** karo Snap ki guide se: https://developers.specs.com/docs/clad (apne agent wala page chuno).
3. **Skill pack install** karo, usi folder mein ye command:
   ```
   npx skills add challengepost/learn-specs --all -y
   ```
4. Agent mein bolo: **`plan-lens`**
   - 20–30 minute ka interview hoga. Jawab `devpost/design-brief.md` (is package mein) se ready hain — wahi bolna hai: Shabd Ghar, room mein Hindi cards, pinch flip, quiz mode.
   - Ye `devpost/design-brief.md` file banayega. **Ye step skip nahi hoga** — rules ki shart hai.

## Step 4 — Build (1–2 sitting, 1–2 ghante each)
1. Chat clear karke agent ko bolo:
   > Read devpost/design-brief.md and build it for SPECS. Follow the brief closely. Get the basic flow working first, then add detail. Write and run LEAF tests for each done criterion, and tell me which pass.
2. Is package ke `Assets/Scripts/` wale TypeScript files agent ko reference ke liye de sakte ho (word data, quiz logic ready hai).
3. Preview mein dekho: 6 cards, flip, quiz. Kuch atke toh screenshot Muse ko bhejo, main fix bataunga.

## Step 5 — Video (30 minute)
- Lens Studio preview ki **screen recording**, kul video **2 minute se kam**.
- Script `submission/video-script.md` mein ready hai.
- Recording Muse ko bhejo — edit, captions, YouTube public upload main karunga.

## Step 6 — Submit (Muse karega)
- Repo public hoga: Lens Studio project files + `devpost/` folder.
- Devpost form, description, video link — sab main bharunga, aapko sirf final screenshot dikhaunga.

---

**Atko toh rukna mat, Boss** — jo screen par dikhe uska screenshot Muse ko bhej do, wahi se aage badhenge.
