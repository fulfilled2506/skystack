# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

## Cursor Cloud specific instructions

SkyStack is a single-package Expo SDK 57 (React Native 0.86 / React 19) hypercasual game. The real products are the iOS/Android apps; there is no backend or other service. Standard commands live in `package.json` scripts and `README.md`.

- Dependencies are plain npm (`package-lock.json`); the startup update script runs `npm install`.
- Tests: `npm test` (vitest, pure TypeScript game engine in `src/game/`). Typecheck: `npm run typecheck`. There is no ESLint config — treat `npm run typecheck` as the lint gate.
- Run the app in the cloud VM via the web target only: `npx expo start --web --port 8081` (Metro serves at `http://localhost:8081`). iOS/Android require EAS Build / device emulators that are not available headless.
- Do not prefix the dev server with `CI=1`: CI mode disables Metro file watching / hot reload. Run without it for a normal dev loop.
- Browser caches the dev bundle aggressively; after code edits, hard-reload (Ctrl+Shift+R) in the browser to pick up changes.
- Known web-preview limitations (NOT environment bugs; the app behaves correctly on native): the isometric SVG tower renders behind the full-screen `LinearGradient` (web paint order differs from native), so the stacked blocks are not visible in the browser, and in-game taps on the root `Pressable` (`onPressIn`) do not register on web, so gameplay/scoring cannot be driven from the browser. Use the vitest suite to validate core stacking/scoring logic, and the Settings/i18n UI to exercise the running web app interactively.
