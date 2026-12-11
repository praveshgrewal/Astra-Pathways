# Design: Astra Pathways

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: modern-minimal
- Shape of the first page: Split Studio (adapted from draw fe1d0d)
- Theme: Observatory Cobalt & Warm Chalk (pinned)
- Axes: light / grotesk-sans / warm-stone-cobalt · posture: restrained · surface: absolute

## Tokens
`client/src/tokens.css` is the source of truth. The roles:
```css
@theme static {
  --color-paper: #F8F7F4;
  --color-paper-2: #EFECE5;
  --color-paper-3: #E5E1D8;
  --color-desk: #F8F7F4;
  --color-cotton: #FFFFFF;
  --color-ink: #101726;
  --color-ink-2: #2E384D;
  --color-muted: #556175;
  --color-rule: rgba(16, 23, 38, 0.13);
  --color-rule-2: rgba(16, 23, 38, 0.24);
  --color-accent: #1E4BD2;
  --color-accent-ink: #FFFFFF;
  --color-accent-2: #163AA8;
  --color-focus: #1E4BD2;
  --color-paid: #1E4BD2;
  --color-board: #0D1526;
  --color-board-2: #152038;
  --color-board-type: #F6F7FA;
  --color-board-muted: #A5B2C7;
  --color-board-accent: #78AEFF;
  --color-board-focus: #78AEFF;
  --font-display: "Geist", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-body: "Geist", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-outlier: "Geist Mono", ui-monospace, SFMono-Regular, monospace;
  --radius-stock: 16px;
  --radius-card: 12px;
  --radius-input: 8px;
  --shadow-card: 0 12px 24px -16px rgba(16, 23, 38, 0.14);
}
```
The spacing scale, type scale, easings, and durations live in `client/src/tokens.css`.

## Controls
- Primary: `--color-accent` (`#1E4BD2`) filled button (`.btn-ink`), 8px radius, 48px min-height (`--color-accent-ink` label)
- Secondary: transparent outline button (`.btn-card`), 8px radius, 48px min-height, `1px solid var(--color-rule-2)`
- Inverse Dark-Band: transparent outline button (`.btn-board`), 8px radius, 48px min-height, `--color-board-focus` focus ring
- Inputs: 48px min-height, 8px radius, `1px solid var(--color-muted)` border (>=3:1 edge contrast), `--color-focus` outline

## Motion
- Character: calm; `transform` and `opacity` only; one subtle settle on load; auto-cycling preview pauses on hover, focus, and explicit pause control; under `prefers-reduced-motion: reduce`, everything settles at once.

## Exports
`client/src/tokens.css` and Tailwind v4 `@theme static` tokens.
