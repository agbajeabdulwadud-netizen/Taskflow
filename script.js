/*
 * TaskFlow — Week 2
 * The tasks array is the single source of truth for the board.
 */

const tasks = [
    { id: 1, title: "Study HTML", priority: "high", status: "todo" },
    { id: 2, title: "Practise CSS Grid", priority: "medium", status: "todo" },
    { id: 3, title: "Read JavaScript notes", priority: "low", status: "todo" },
    { id: 4, title: "Build Portfolio", priority: "high", status: "doing" },
    { id: 5, title: "Learn JavaScript Functions", priority: "medium", status: "doing" },
    { id: 6, title: "Create GitHub Account", priority: "low", status: "done" }
];

const statuses = ["todo", "doing", "done"];
const statusLabels = {
    todo: "To Do",
    doing: "In Progress",
    done: "Done"
};

const todoColumn = document.querySelector("#todo-column");
const doingColumn = document.querySelector("#doing-column");
const doneColumn = document.querySelector("#done-column");
const board = document.querySelector(".kanban-board");

const todoCount = document.querySelector("#todo-count");
const doingCount = document.querySelector("#doing-count");
const doneCount = document.querySelector("#done-count");

const taskForm = document.querySelector("#task-form");
const taskTitle = document.querySelector("#task-title");
const taskPriority = document.querySelector("#task-priority");

const columns = {
    todo: todoColumn,
    doing: doingColumn,
    done: doneColumn
};

const countElements = {
    todo: todoCount,
    doing: doingCount,
    done: doneCount
};

// Create a task card using DOM methods and the task's data.
function createTaskCard(task) {
    const card = document.createElement("article");
    card.classList.add("task-card");
    card.dataset.id = task.id;

    const title = document.createElement("h3");
    title.classList.add("task-title");
    title.textContent = task.title;

    const priority = document.createElement("span");
    priority.classList.add("priority", `priority-${task.priority}`);
    priority.textContent =
        task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const currentIndex = statuses.indexOf(task.status);

    if (currentIndex > 0) {
        const moveLeftButton = document.createElement("button");
        moveLeftButton.type = "button";
        moveLeftButton.dataset.action = "move-left";
        moveLeftButton.textContent = "← Move left";
        moveLeftButton.setAttribute(
            "aria-label",
            `Move ${task.title} to ${statusLabels[statuses[currentIndex - 1]]}`
        );
        actions.appendChild(moveLeftButton);
    }

    if (currentIndex < statuses.length - 1) {
        const moveRightButton = document.createElement("button");
        moveRightButton.type = "button";
        moveRightButton.dataset.action = "move-right";
        moveRightButton.textContent = "Move right →";
        moveRightButton.setAttribute(
            "aria-label",
            `Move ${task.title} to ${statusLabels[statuses[currentIndex + 1]]}`
        );
        actions.appendChild(moveRightButton);
    }

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.classList.add("delete-task-button");
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
    actions.appendChild(deleteButton);

    card.appendChild(title);
    card.appendChild(priority);
    card.appendChild(actions);

    return card;
}

// Rebuild the task cards and counts from the tasks array.
function render() {
    // Remove only task cards; keep each column heading and count element.
    document.querySelectorAll(".task-card").forEach(card => card.remove());

    tasks.forEach(function(task) {
        const card = createTaskCard(task);
        columns[task.status].appendChild(card);
    });

    statuses.forEach(function(status) {
        countElements[status].textContent =
            tasks.filter(task => task.status === status).length;
    });
}

// Add a task without reloading the page.
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const priority = taskPriority.value;

    if (title === "") {
        alert("Please enter a task title.");
        taskTitle.focus();
        return;
    }

    let newId = Date.now();
    while (tasks.some(task => task.id === newId)) {
        newId += 1;
    }

    tasks.push({
        id: newId,
        title: title,
        priority: priority,
        status: "todo"
    });

    render();
    taskForm.reset();
    taskTitle.focus();
});

// One listener handles clicks on all current and future task buttons.
board.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button || !board.contains(button)) {
        return;
    }

    const card = button.closest(".task-card");
    const taskId = Number(card.dataset.id);
    const task = tasks.find(item => item.id === taskId);

    if (!task) {
        return;
    }

    const currentIndex = statuses.indexOf(task.status);

    if (button.dataset.action === "move-left") {
        if (currentIndex > 0) {
            task.status = statuses[currentIndex - 1];
        }
    } else if (button.dataset.action === "move-right") {
        if (currentIndex < statuses.length - 1) {
            task.status = statuses[currentIndex + 1];
        }
    } else if (button.dataset.action === "delete") {
        const shouldDelete = confirm(`Delete "${task.title}"?`);

        if (shouldDelete) {
            const taskIndex = tasks.findIndex(item => item.id === taskId);
            tasks.splice(taskIndex, 1);
        } else {
            return;
        }
    }

    render();
});

// Stretch goal: double-click a task title to edit it.
board.addEventListener("dblclick", function(event) {
    const titleElement = event.target.closest(".task-title");

    if (!titleElement || !board.contains(titleElement)) {
        return;
    }

    const card = titleElement.closest(".task-card");
    const taskId = Number(card.dataset.id);
    const task = tasks.find(item => item.id === taskId);

    if (!task) {
        return;
    }

    const updatedTitle = prompt("Edit task title:", task.title);

    if (updatedTitle === null) {
        return;
    }

    const cleanTitle = updatedTitle.trim();

    if (cleanTitle === "") {
        alert("A task title cannot be empty.");
        return;
    }

    task.title = cleanTitle;
    render();
});

// Show the initial tasks when the page loads.
render();
