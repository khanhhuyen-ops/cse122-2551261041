const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const todoList = document.getElementById("todo-list");
const taskCounter = document.getElementById("task-counter");

let nextTaskId = 4;

let tasks = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false },
];

/**
 * Tạo một phần tử <li> biểu diễn một công việc trong danh sách.
 */
function createTaskItemElement(task) {
    const item = document.createElement("li");
    item.className = task.done ? "todo-item done" : "todo-item";
    item.dataset.id = String(task.id);

    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "todo-toggle";
    toggleButton.dataset.action = "toggle";
    toggleButton.setAttribute("aria-pressed", String(task.done));

    const checkBox = document.createElement("span");
    checkBox.className = "check-box";
    checkBox.setAttribute("aria-hidden", "true");

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    toggleButton.append(checkBox, taskText);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn-delete";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Xoá";
    deleteButton.setAttribute("aria-label", `Xoá công việc: ${task.text}`);

    item.append(toggleButton, deleteButton);
    return item;
}

/**
 * Cập nhật dòng thống kê số công việc chưa hoàn thành.
 */
function updateCounter() {
    if (!taskCounter) {
        return;
    }

    const remainingCount = tasks.filter((task) => !task.done).length;
    taskCounter.textContent = `Còn ${remainingCount} việc chưa hoàn thành`;
}

/**
 * Kết xuất toàn bộ danh sách công việc và cập nhật bộ đếm.
 */
function renderTasks() {
    if (!todoList) {
        return;
    }

    const fragment = document.createDocumentFragment();

    if (tasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "empty-state";
        emptyItem.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên!";
        fragment.appendChild(emptyItem);
    } else {
        for (const task of tasks) {
            fragment.appendChild(createTaskItemElement(task));
        }
    }

    todoList.replaceChildren(fragment);
    updateCounter();
}

function addTask(rawText) {
    const text = rawText.trim();
    if (!text) {
        return;
    }

    tasks.push({
        id: nextTaskId,
        text,
        done: false,
    });
    nextTaskId += 1;

    renderTasks();
}

function toggleTask(taskId) {
    tasks = tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
    );
    renderTasks();
}

function deleteTask(taskId) {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
}

if (todoForm && taskInput) {
    todoForm.addEventListener("submit", (event) => {
        event.preventDefault();
        addTask(taskInput.value);
        taskInput.value = "";
        taskInput.focus();
    });
}

if (todoList) {
    todoList.addEventListener("click", (event) => {
        const actionButton = event.target.closest("button[data-action]");
        if (!actionButton) {
            return;
        }

        const listItem = actionButton.closest("li.todo-item");
        if (!listItem) {
            return;
        }

        const taskId = Number(listItem.dataset.id);
        const { action } = actionButton.dataset;

        if (action === "toggle") {
            toggleTask(taskId);
        } else if (action === "delete") {
            deleteTask(taskId);
        }
    });
}

renderTasks();
