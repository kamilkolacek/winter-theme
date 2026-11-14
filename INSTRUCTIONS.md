# Winter Wonderland: Instructions

## Setup

1. Install the mod (see the Install section of the README).
2. Start a new Claude Code session, or keep working in the one where you installed it. The theme applies at session start.
3. Open the session in the Claude desktop app (or the mobile app) to see the colors and the animated scene. The terminal and editor extensions don't draw themes, but they still show the countdown and run `/snow`.

## Commands

| Command | What it does |
| --- | --- |
| `/snow` | Toggles the animated winter scene on or off |
| `/snow on` | Turns the scene on |
| `/snow off` | Turns the scene off; the Christmas colors stay |

Your `/snow` choice is saved and carries over to new sessions.

The status line always shows a Christmas countdown, such as `⛄ 41 sleeps till Christmas`. It refreshes hourly.

## File structure

```
.claude-plugin/
  plugin.json        the mod's name, version and description
  marketplace.json   makes this repository installable with /plugin install
hooks/
  hooks.json         points Claude Code at register.tsx
  register.tsx       the color palette, /snow, the countdown, and drawing the scene
  scene.ts           the cartoon SVG scene and all its animations
  make-colors.js     helper that builds a full theme from a few colors (do not edit)
  make-colors.d.ts   its type declarations
```

## Customizing

- **Colors:** edit the `roles` and `anchors` hex values in `hooks/register.tsx`. Light and dark mode each have their own block.
- **Scene:** everything is drawn in `hooks/scene.ts`. Positions use a 1600×1000 canvas, colors live in the `<style>` block, and night colors sit under `@media (prefers-color-scheme: dark)`.
- Keep the scene under 131,072 characters. It can't run scripts or load images.

## Caveats

- The scene picks day or night from your system appearance setting. If the Claude app is set to a different mode than your OS, the sky may not match the app.
- If your system asks for reduced motion, the scene holds still and the sleigh is hidden.
- `$.theme.set` replaces any other theme mod that is active in the same session. The last one to load wins.
