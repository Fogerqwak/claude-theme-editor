# Theme Editor for Claude Desktop

Design your own theme for the Claude desktop app, see it live on a mock of the app, and put it on with one line.

**Open the editor:** https://fogerqwak.github.io/claude-theme-editor/

- Colors of surfaces and text, five meaning colors (accent, danger, success, warning, pro), a still background (flat color or gradient) and the look of messages: font, cards, roundness, border.
- Fourteen ready themes to start from, or a Random button for a fresh theme the app will paint. Dark: Night, Matrix, DirectHeader, Glass, Mono, Fjord, Espresso, Forest, Plum, Ocean. Light: Aero, Paper, Mist, Sand.
- The editor runs the same contrast check the app does, so it tells you before you paste if the app would refuse to paint your theme.
- Still backgrounds only, nothing animated and no blur: a theme costs the app nothing while you work.

## Put a theme on

1. Install once. In a chat in the Claude desktop app, or at the prompt of a terminal session:

   ```
   /plugin install theme-editor --marketplace Fogerqwak/claude-theme-editor
   ```

   Or in the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `Fogerqwak/claude-theme-editor`, then Add plugin.

2. Pick a ready theme, or paste the line the editor gives you:

   ```
   /skin aero
   /skin <code from the editor>
   ```

   The theme is remembered across sessions. `/skin` alone lists the ready themes, `/skin off` brings back the app's own look.

A theme is just its line, so you can send it to a friend, or share the editor link with your theme in it.

## Where it works

The app does the drawing, so themes show in the Claude desktop app on macOS, Windows and Linux, and in the mobile app. The terminal keeps its own look.

## Files

- `docs/`: the editor page, served by GitHub Pages
- `hooks/register.ts`: the `/skin` command, which turns a code into a theme
- `docs/themes.js`: the ready themes and the theme code, shared by the page and the mod
- `hooks/make-colors.js`: palette builder from the Claude Code plugin authoring kit, unchanged (a copy also sits in `docs/`)

Unofficial. Not made by, affiliated with or endorsed by Anthropic. Claude is a trademark of Anthropic, PBC.
