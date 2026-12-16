# React Task List

A small to-do list built with React and Vite. You can add tasks, mark them done, delete them, and filter by all / active / done. Tasks are saved in the browser with `localStorage`.

It is a learning project, deliberately small.

## How to run
```
npm install
npm run dev
```
Then open the address Vite prints (usually http://localhost:5173).

## Tests
`npm test` runs tests for the task functions in `src/tasks.js` (uses Node's built-in test runner).

## Files
- `src/App.jsx`: the component (state, form, list, filters)
- `src/tasks.js`: pure functions that add, toggle, delete and filter tasks
- `src/tasks.test.js`: tests for those functions
- `src/main.jsx`: starts the app, `src/style.css`: styling

## What I practiced
- `useState` and `useEffect`
- Controlled inputs and handling forms in React
- Rendering lists with `map` and `key`
- Not changing state directly (always creating new arrays)
- Keeping logic in plain functions so it can be tested

## Limits
No editing of a task, no drag and drop, no server. Data stays in one browser.

## Copyright

© 2026 Mai Mahmoud Kamal Muhammed. All rights reserved.

This project and its contents are the property of Mai Mahmoud Kamal Muhammed. It is published for viewing and evaluation only. Copying, reuse, modification or redistribution, in whole or in part, needs prior written permission. See [LICENSE](LICENSE).
