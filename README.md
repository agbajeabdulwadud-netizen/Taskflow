# TaskFlow — Kanban Board

A responsive Kanban task board built with HTML, CSS, and vanilla JavaScript as part of the SkillMe remote web development internship.

## Project files

- `index.html` — semantic page structure and task-entry form
- `style.css` — responsive layout, styling, and priority labels
- `script.js` — task data, board rendering, task creation, and column counts

## Current features

- Three Kanban columns: To Do, In Progress, and Done
- Tasks stored as objects in a JavaScript array
- Board cards generated dynamically from the task array
- Add tasks with a selected priority
- Empty task titles are rejected
- Form submission does not reload the page
- Column counts update automatically
- Responsive layout using CSS Grid and Flexbox

## Run locally

1. Clone or download this repository.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a web browser.

## Current Week 2 progress

The current implementation supports displaying tasks from the array, adding tasks, and updating column counts. Moving and deleting tasks with event delegation are the next development steps.

## Note

Tasks are currently stored in browser memory. Refreshing the page restores the sample tasks because persistent storage has not yet been added.
