---
name: hk-p6-chinese-game
description: >-
  Guidelines and standards for creating new Hong Kong P6 Chinese learning games
  for an ADHD learner in this repository, including mandatory HK Cantonese
  read-along buttons next to every choice and word, common menu linking, and
  Google Analytics tracking.
---

# HK P6 Chinese Game Design & Read-Along Skill

Follow these rules whenever creating or updating any Chinese learning game in this workspace.

## 1. Mandatory HK Cantonese Read-Along (`zh-HK`)

- **Always provide HK Cantonese (`zh-HK`) TTS** using `window.speechSynthesis`:
  - Listen to `voiceschanged` and prioritize `zh-HK` / `yue-HK` / Cantonese voices (e.g. `Sinji`, `Tracy`, `Danny`, `HiuGaai`, `HiuMaan`, `WanLung`), always setting `utter.lang = "zh-HK"`.
- **Read-Along Button Next to Every Choice and Word**:
  - Put a dedicated `🗣️` read-along button (`<button type="button" class="speak-chip-btn" aria-label="朗讀：...">🗣️ 讀</button>`) **next to every single**:
    - Answer choice / option
    - Target word, idiom, or pronoun
    - Passage sentence or sentence island
    - Question prompt
  - **Never nest `<button>` inside `<button>`**: wrap the interactive choice `<button>` and the `🗣️ 讀` `<button>` side-by-side inside a `<div class="choice-row">` so tapping `🗣️ 讀` reads that item aloud without selecting or submitting the answer.
- **Auto Read-Along Toggle**:
  - Include an `🎧 自動粵語伴讀：開/關` toggle (enabled by default) and a `⏹️ 停止朗讀` button.
  - Highlight the active sentence (`.reading-now`) while it is being spoken.

## 2. ADHD-Friendly & Accessible Gameplay

- **Zero typing**: Use tap-to-select, tap-to-highlight, or tap-to-order interactions with `min-height: 48px` touch targets.
- **Bite-sized chunks**: Keep passages short (3–5 sentences) with generous line height (`1.85–1.95`) and an optional **📏 逐句專注尺** (line-by-line focus highlighter).
- **Immediate gentle feedback**: Show clear explanations immediately after each answer, and celebrate mastery with `localStorage` persistence and `@media (prefers-reduced-motion: no-preference)` confetti.
- **Accessibility**: Use semantic landmarks (`<header>`, `<nav>`, `<main>`), native `<button>` elements, `aria-pressed`, `aria-live="polite"`, skip links, and `:focus-visible` outlines.

## 3. Common Menu & Analytics

- **Connect all games with the common top menu**:
  - Include `<nav class="site-menu" aria-label="遊戲總選單">` at the top of every game HTML page (`index.html`, `reading-quest.html`, and any new game), marking the active page with `class="site-menu-link active" aria-current="page"`.
- **Google Analytics 4**:
  - Include the GA4 snippet (`G-12WX6N0ECN`) in `<head>` on every HTML page and fire `gtag('event', ...)` on round mastery.
