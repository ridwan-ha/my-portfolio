// Academic Planner (todo.html)
// Each task is stored as { id, text, completed } in localStorage under "tasks".

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');

const TRASH_ICON_PATH = 'M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z';

function getTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  // Tasks saved by the old version had no id, so give them one and save it.
  let addedIds = false;
  tasks.forEach(function (task, index) {
    if (!task.id) {
      task.id = Date.now() + '-' + index;
      addedIds = true;
    }
  });
  if (addedIds) {
    saveTasks(tasks);
  }
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTaskToPage(task) {
  const li = document.createElement('li');
  li.className = 'todo';
  if (task.completed) {
    li.classList.add('done');
  }

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.setAttribute('aria-label', 'Mark task as done');
  checkbox.addEventListener('change', function () {
    setCompleted(task.id, checkbox.checked);
    li.classList.toggle('done', checkbox.checked);
  });

  // textContent (not innerHTML) shows the text exactly as typed,
  // so a task like "<b>hi</b>" can never be run as HTML.
  const span = document.createElement('span');
  span.className = 'todo-text';
  span.textContent = task.text;

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.type = 'button';
  deleteButton.setAttribute('aria-label', 'Delete task');
  deleteButton.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor">' +
    '<path d="' + TRASH_ICON_PATH + '"/></svg>';
  deleteButton.addEventListener('click', function () {
    deleteTask(task.id);
    li.remove();
  });

  li.append(checkbox, span, deleteButton);
  todoListUL.appendChild(li);
}

function setCompleted(id, completed) {
  const tasks = getTasks();
  tasks.forEach(function (task) {
    if (task.id === id) {
      task.completed = completed;
    }
  });
  saveTasks(tasks);
}

function deleteTask(id) {
  // Deleting by id (not by text) means two tasks with the same name stay separate.
  const tasks = getTasks().filter(function (task) {
    return task.id !== id;
  });
  saveTasks(tasks);
}

if (todoForm) {
  getTasks().forEach(addTaskToPage);

  // Listening for "submit" means both clicking ADD and pressing Enter work.
  todoForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const taskText = todoInput.value.trim();
    if (taskText === '') {
      return;
    }
    // Time + random letters, so two tasks never get the same id.
    const id = Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    const task = { id: id, text: taskText, completed: false };
    const allTasks = getTasks();
    allTasks.push(task);
    saveTasks(allTasks);
    addTaskToPage(task);
    todoInput.value = '';
  });
}
