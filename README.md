# Basic Clicker Project

A small React counter app, built as a first React project. Each feature teaches one React idea:

- **State** (`useState`): the count, and the step size (+1, +5 or +10).
- **Disabled buttons that depend on state**: "Minus one" can't go below 0, and "Reset" is disabled at 0.
- **Effects** (`useEffect` with a lazy `useState` initializer): the count is saved to `localStorage` and survives a page reload.
- **Derived values and conditional rendering**: a message appears when you reach 10, 25, 50 or 100.
- **Props**: the step-size buttons are a separate `StepPicker` component.

## Running it

You need [Node.js](https://nodejs.org) 18 or later.

```sh
npm install
npm run dev       # open the address Vite prints, usually http://localhost:5173
npm run build     # production build into dist/
```

Built with React 19 and Vite 6.
