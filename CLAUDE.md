# Basic Clicker Project

A small React counter for learning state, effects and props. Built with Vite.

## Commands

Run from the root unless noted. These worked when this file was written, except where it says "not run" or "fails".

| What | Command | Notes |
|---|---|---|
| Install | `npm ci` |  |
| Run | `npm run dev` | `http://localhost:5173` |
| Build | `npm run build` |  |

## Where things are

| Path | What it is |
|---|---|
| `src/App.jsx` | The counter, milestones and saving |
| `src/StepPicker.jsx` | The step size buttons |

## Rules

- Beginners read this code. Keep it simple, and don't add libraries or TypeScript.
- The count must survive a reload, and the page must still work when browser storage is blocked.
- There are no automated tests. After a change, run it and try the part you changed.
- The version is in `package.json`, and the README links to that release. Change both together, and only for a release.
