const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks on refresh
window.onload = loadTasks;

function addTask() {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    createTask(task);
    saveTask(task);

    taskInput.value = "";
}

function createTask(task) {
    const li = document.createElement("li");
    li.innerHTML = `
        ${task}
        <button onclick="deleteTask(this)">X</button>
    `;
    taskList.appendChild(li);
}

function deleteTask(button) {
    const li = button.parentElement;
    removeTask(li.firstChild.textContent.trim());
    li.remove();
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task));
}

function removeTask(taskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => task !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}