// References
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filters = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clearCompleted");

// Storage
let tasks = [];
let currentFilter = "all";
const STORAGE_KEY = "todo_data_v1";

// Generate unique ID
const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// Save & Load
const saveTasks = () =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

const loadTasks = () => {
  tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

// Render
function renderTasks() {
  taskList.innerHTML = "";

  const filtered = tasks.filter((t) => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  if (filtered.length === 0) {
    const li = document.createElement("li");
    li.className = "task-item";
    li.style.justifyContent = "center";
    li.textContent = "No tasks — add one ✨";
    taskList.appendChild(li);
    updateCount();
    return;
  }

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";

    const left = document.createElement("div");
    left.className = "left";

    const check = document.createElement("button");
    check.className = "checkbox" + (task.completed ? " checked" : "");
    check.innerHTML = task.completed ? "✔" : "";
    check.addEventListener("click", () => toggleComplete(task.id));

    const text = document.createElement("div");
    text.className = "task-text" + (task.completed ? " completed" : "");
    text.textContent = task.text;

    left.appendChild(check);
    left.appendChild(text);

    const actions = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.className = "icon-btn";
    editBtn.textContent = "✏️";
    editBtn.addEventListener("click", () => editTask(task.id));

    const delBtn = document.createElement("button");
    delBtn.className = "icon-btn";
    delBtn.textContent = "🗑️";
    delBtn.addEventListener("click", () => deleteTask(task.id));

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(actions);

    taskList.appendChild(li);
  });

  updateCount();
}

// Task Operations
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ id: uid(), text, completed: false });
  saveTasks();
  taskInput.value = "";
  renderTasks();
}

function toggleComplete(id) {
  const t = tasks.find((x) => x.id === id);
  t.completed = !t.completed;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function editTask(id) {
  const t = tasks.find((x) => x.id === id);
  const updated = prompt("Edit task:", t.text);
  if (updated && updated.trim() !== "") {
    t.text = updated.trim();
    saveTasks();
    renderTasks();
  }
}

// Filter Buttons
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.completed);
  saveTasks();
  renderTasks();
});

function updateCount() {
  taskCount.textContent = `${tasks.length} tasks`;
}

// Add listeners
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Init
loadTasks();
renderTasks();
