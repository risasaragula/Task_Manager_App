// Selectors
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const searchInput = document.getElementById("search");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task event
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

// Search filter
searchInput.addEventListener("input", filterTasks);

// Add Task Function
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  createTaskElement(taskText);
  saveTask(taskText);

  taskInput.value = "";
}

// Create Task Element
function createTaskElement(taskText, completed = false) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="complete-btn">✔</button>
      <button class="delete-btn">✖</button>
    </div>
  `;

  // Complete Button
  li.querySelector(".complete-btn").addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  // Delete Button
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    updateLocalStorage();
  });

  taskList.appendChild(li);
}

// Save Task to localStorage
function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskText, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load Tasks
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => createTaskElement(task.text, task.completed));
}

// Update localStorage
function updateLocalStorage() {
  let tasks = [];
  document.querySelectorAll("#task-list li").forEach((li) => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Filter Tasks
function filterTasks() {
  const search = searchInput.value.toLowerCase();
  document.querySelectorAll("#task-list li").forEach((li) => {
    const text = li.querySelector("span").textContent.toLowerCase();
    li.style.display = text.includes(search) ? "flex" : "none";
  });
}
