
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const tasksCount = document.getElementById('tasksCount');
const taskMessage = document.getElementById('taskMessage');
const clearTasksBtn = document.getElementById('clearTasks');

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.classList.toggle('completed', task.completed);

    // Task text
    const span = document.createElement('span');
    span.textContent = task.text;

    // Actions: toggle, delete
    const actions = document.createElement('div');
    actions.className = "task-actions";

    const toggleBtn = document.createElement('button');
    toggleBtn.title = task.completed ? "Mark as Incomplete" : "Mark as Complete";
    toggleBtn.className = "task-btn";
    toggleBtn.innerHTML = task.completed ? "✅" : "☑️";
    toggleBtn.onclick = () => toggleTask(idx);

    const delBtn = document.createElement('button');
    delBtn.title = "Delete";
    delBtn.className = "task-btn";
    delBtn.innerHTML = "🗑️";
    delBtn.onclick = () => deleteTask(idx);

    actions.append(toggleBtn, delBtn);
    li.append(span, actions);
    taskList.append(li);
  });
  tasksCount.textContent = tasks.length === 1 ? "1 task" : `${tasks.length} tasks`;
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask(e) {
  if (e) e.preventDefault();
  const value = taskInput.value.trim();
  if (!value) {
    showMessage("Please enter a task!", true);
    return;
  }
  tasks.push({ text: value, completed: false });
  taskInput.value = '';
  showMessage("Task added!", false);
  renderTasks();
}

function toggleTask(idx) {
  tasks[idx].completed = !tasks[idx].completed;
  renderTasks();
}

function deleteTask(idx) {
  tasks.splice(idx, 1);
  renderTasks();
  showMessage("Task deleted.", false);
}

function clearAllTasks() {
  if (confirm("Delete all tasks?")) {
    tasks = [];
    renderTasks();
    showMessage("All tasks cleared.", false);
  }
}

function showMessage(msg, isError) {
  taskMessage.textContent = msg;
  taskMessage.style.color = isError ? "#ba1c1c" : "#15803d";
  setTimeout(() => taskMessage.textContent = '', 1500);
}

// Event listeners
taskForm.addEventListener('submit', addTask);
clearTasksBtn.addEventListener('click', clearAllTasks);
window.addEventListener('DOMContentLoaded', renderTasks);
