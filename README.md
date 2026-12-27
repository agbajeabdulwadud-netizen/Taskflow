# TaskFlow — Kanban Board

A responsive Kanban task board built with HTML, CSS, and vanilla JavaScript as part of the SkillMe remote web development internship.

## Project files

- `index.html` — semantic page structure and task-entry form
- `style.css` — responsive layout, styling, priority labels, and task action controls
- `script.js` — task data, dynamic rendering, task creation, moving, editing, deletion, and event delegation

## Features

- Three Kanban columns: To Do, In Progress, and Done
- Tasks stored as objects in a JavaScript array
- Board cards generated dynamically from the task array
- Add tasks with a selected priority
- Empty task titles are rejected
- Form submission does not reload the page
- Column counts update automatically
- Move tasks one column left or right
- Delete tasks after a confirmation prompt
- Event delegation: one board click listener handles dynamically created task buttons
- Task IDs stored in each card using `data-id`
- Double-click a task title to edit it (stretch goal)
- Responsive layout using CSS Grid and Flexbox

## How to use

1. Enter a task title and choose its priority.
2. Select **Add Task** to place it in the To Do column.
3. Use **Move right** or **Move left** to change its column.
4. Select **Delete** and confirm to remove a task.
5. Double-click a task title to edit it.

## Run locally

1. Clone or download this repository.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a web browser.

## Data storage

Tasks are currently stored in JavaScript memory. Refreshing the page restores the sample tasks because persistent storage has not been added.
