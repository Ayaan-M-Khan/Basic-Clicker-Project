# Basic Clicker Project

A beginner-friendly React counter with selectable step sizes, progress milestones, and a count that survives reloads.

[Source release v1.0.1](https://github.com/Ayaan-M-Khan/Basic-Clicker-Project/releases/tag/v1.0.1) · [Package metadata](package.json)

## What you'll learn

- **State** (`useState`): the count, and the step size (+1, +5 or +10).
- **Disabled buttons that depend on state**: "Minus one" can't go below 0, and "Reset" is disabled at 0.
- **Effects** (`useEffect` with a lazy `useState` initializer): the count is saved to `localStorage` and restored on reload when browser storage is available.
- **Derived values and conditional rendering**: a message appears when you reach 10, 25, 50 or 100.
- **Props**: the step-size buttons are a separate `StepPicker` component.

## Run locally

You need [Node.js](https://nodejs.org) 18 or later.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173`. Try adding 10, reloading, then resetting the counter.

Run `npm run build` to create a production build in `dist/`, and `npm run preview` to serve it locally.

Start with [`src/App.jsx`](src/App.jsx) for the counter logic or [`src/StepPicker.jsx`](src/StepPicker.jsx) for the component that receives props.

Built with React 19 and Vite 6.
