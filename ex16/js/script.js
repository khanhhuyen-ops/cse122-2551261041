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

function addTask(text) {
    tasks.push({
        id: nextTaskId,
        text,
        done: false,
    });
    nextTaskId += 1;

    renderTasks();
}

function toggleTask(taskId, listItem, button) {
    const task = tasks.find((entry) => entry.id === taskId);
    if (!task) {
        return;
    }
    task.done = !task.done;
    listItem.classList.toggle("done", task.done);
    button.setAttribute("aria-pressed", String(task.done));
    updateCounter();
}

function deleteTask(taskId) {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
}

if (todoForm && taskInput) {
    taskInput.addEventListener("input", () => taskInput.setCustomValidity(""));
    todoForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const text = taskInput.value.trim();
        if (!text) {
            taskInput.setCustomValidity("Vui lòng nhập tên công việc.");
            taskInput.reportValidity();
            return;
        }
        addTask(text);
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
            toggleTask(taskId, listItem, actionButton);
        } else if (action === "delete") {
            const nextItem = listItem.nextElementSibling || listItem.previousElementSibling;
            const nextId = nextItem?.dataset.id;
            deleteTask(taskId);
            const nextButton = nextId && todoList.querySelector(`[data-id="${nextId}"] .btn-delete`);
            (nextButton || taskInput)?.focus();
        }
    });
}

renderTasks();
