/*
 * TaskFlow — Week 2 progress
 * Tasks are stored in this array. The board is rendered from this data.
 */

const tasks = [
    {
        id: 1,
        title: "Study HTML",
        priority: "high",
        status: "todo"
    },
    {
        id: 2,
        title: "Practise CSS Grid",
        priority: "medium",
        status: "todo"
    },
    {
        id: 3,
        title: "Read JavaScript notes",
        priority: "low",
        status: "todo"
    },
    {
        id: 4,
        title: "Build Portfolio",
        priority: "high",
        status: "doing"
    },
    {
        id: 5,
        title: "Learn JavaScript Functions",
        priority: "medium",
        status: "doing"
    },
    {
        id: 6,
        title: "Create GitHub Account",
        priority: "low",
        status: "done"
    }
];

// Select the three Kanban columns.
const todoColumn = document.querySelector("#todo-column");
const doingColumn = document.querySelector("#doing-column");
const doneColumn = document.querySelector("#done-column");

// Select the task form and its controls.
const taskForm = document.querySelector("#task-form");
const taskTitle = document.querySelector("#task-title");
const taskPriority = document.querySelector("#task-priority");

// Render the board from the tasks array.
function render() {
    // Clear the old cards so they are not duplicated.
    todoColumn.innerHTML = "";
    doingColumn.innerHTML = "";
    doneColumn.innerHTML = "";

    // Create and place one card for every task.
    tasks.forEach(function(task) {
        const card = document.createElement("article");
        card.classList.add("task-card");

        const title = document.createElement("h3");
        title.classList.add("task-title");
        title.textContent = task.title;

        const priority = document.createElement("span");
        priority.classList.add("priority", `priority-${task.priority}`);
        priority.textContent =
            task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

        card.appendChild(title);
        card.appendChild(priority);

        if (task.status === "todo") {
            todoColumn.appendChild(card);
        } else if (task.status === "doing") {
            doingColumn.appendChild(card);
        } else if (task.status === "done") {
            doneColumn.appendChild(card);
        }
    });

    // Keep the displayed counts in sync with the tasks array.
    document.querySelector("#todo-count").textContent =
        tasks.filter(task => task.status === "todo").length;

    document.querySelector("#doing-count").textContent =
        tasks.filter(task => task.status === "doing").length;

    document.querySelector("#done-count").textContent =
        tasks.filter(task => task.status === "done").length;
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

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priority,
        status: "todo"
    };

    tasks.push(newTask);
    render();
    taskForm.reset();
    taskTitle.focus();
});

// Display the initial tasks when the page loads.
render();
