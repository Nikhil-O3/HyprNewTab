const windowsContainer = document.getElementById('windows-container');
const addWindowBtn = document.getElementById('add-window');
const storageKey = 'hyprland_todo_windows';

function loadWindows() {
  try {
    const data = localStorage.getItem(storageKey);
    const parsed = data ? JSON.parse(data) : null;

    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (error) {
    console.warn('Could not load saved windows', error);
  }

  return [
    {
      title: 'Today',
      todos: [
        { text: 'Add your first real task', done: false },
        { text: 'Rename this window', done: false }
      ]
    }
  ];
}

function saveWindows(windows) {
  localStorage.setItem(storageKey, JSON.stringify(windows));
}

function createButton(className, label, title) {
  const button = document.createElement('button');
  button.className = `icon-button ${className}`;
  button.type = 'button';
  button.textContent = label;
  button.title = title;
  button.setAttribute('aria-label', title);

  return button;
}

function createWindowElement(windowData, windowIdx) {
  const win = document.createElement('div');
  win.className = 'window';
  const todos = Array.isArray(windowData.todos) ? windowData.todos : [];
  const doneCount = todos.filter(todo => todo.done).length;
  const progress = todos.length === 0 ? 0 : Math.round((doneCount / todos.length) * 100);

  const header = document.createElement('div');
  header.className = 'window-header';

  const index = document.createElement('span');
  index.className = 'window-index';
  index.textContent = String(windowIdx + 1).padStart(2, '0');

  const title = document.createElement('input');
  title.className = 'window-title';
  title.value = windowData.title;
  title.placeholder = 'Window title';
  title.addEventListener('input', () => {
    windowData.title = title.value;
    updateAndSave();
  });

  const actions = document.createElement('div');
  actions.className = 'window-actions';

  const clearDone = createButton('clear-done', '✓', 'Clear completed tasks');
  clearDone.disabled = doneCount === 0;
  clearDone.addEventListener('click', () => {
    windowData.todos = todos.filter(todo => !todo.done);
    updateAndSave();
  });

  const duplicateWindow = createButton('duplicate-window', '++', 'Duplicate window');
  duplicateWindow.addEventListener('click', () => {
    windows.splice(windowIdx + 1, 0, {
      title: `${windowData.title || 'Window'} Copy`,
      todos: todos.map(todo => ({ ...todo }))
    });
    updateAndSave();
  });

  const delWin = createButton('delete-window', 'x', 'Delete window');
  delWin.addEventListener('click', () => {
    windows.splice(windowIdx, 1);
    updateAndSave();
  });

  actions.appendChild(clearDone);
  actions.appendChild(duplicateWindow);
  actions.appendChild(delWin);

  header.appendChild(index);
  header.appendChild(title);
  header.appendChild(actions);
  win.appendChild(header);

  const progressWrap = document.createElement('div');
  progressWrap.className = 'window-progress';
  progressWrap.style.setProperty('--progress', `${progress}%`);

  const progressMeta = document.createElement('div');
  progressMeta.className = 'progress-meta';

  const count = document.createElement('span');
  count.textContent = `${doneCount}/${todos.length} done`;

  const percent = document.createElement('span');
  percent.textContent = `${progress}%`;

  const progressTrack = document.createElement('div');
  progressTrack.className = 'progress-track';

  const progressBar = document.createElement('div');
  progressBar.className = 'progress-bar';

  progressMeta.appendChild(count);
  progressMeta.appendChild(percent);
  progressTrack.appendChild(progressBar);
  progressWrap.appendChild(progressMeta);
  progressWrap.appendChild(progressTrack);
  win.appendChild(progressWrap);

  if (todos.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'No tasks in this window';
    win.appendChild(emptyState);
  } else {
    const todoList = document.createElement('ul');
    todoList.className = 'todo-list';

    todos.forEach((todo, todoIdx) => {
      const item = document.createElement('li');
      item.className = `todo-item${todo.done ? ' is-done' : ''}`;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = Boolean(todo.done);
      checkbox.addEventListener('change', () => {
        todo.done = checkbox.checked;
        updateAndSave();
      });

      const text = document.createElement('input');
      text.className = 'todo-text';
      text.value = todo.text;
      text.placeholder = 'Task';
      text.addEventListener('input', () => {
        todo.text = text.value;
        updateAndSave();
      });

      const delBtn = createButton('delete-todo', '-', 'Delete task');
      delBtn.addEventListener('click', () => {
        todos.splice(todoIdx, 1);
        updateAndSave();
      });

      item.appendChild(checkbox);
      item.appendChild(text);
      item.appendChild(delBtn);
      todoList.appendChild(item);
    });

    win.appendChild(todoList);
  }

  const addTodo = document.createElement('form');
  addTodo.className = 'add-todo';

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Add new task...';

  const addBtn = document.createElement('button');
  addBtn.type = 'submit';
  addBtn.textContent = '+';

  addTodo.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();

    if (!text) {
      return;
    }

    if (!Array.isArray(windowData.todos)) {
      windowData.todos = [];
    }

    windowData.todos.push({ text, done: false });
    input.value = '';
    updateAndSave();
  });

  addTodo.appendChild(input);
  addTodo.appendChild(addBtn);
  win.appendChild(addTodo);

  return win;
}

let windows = loadWindows();

function updateAndSave() {
  saveWindows(windows);
  render();
}

function render() {
  windowsContainer.innerHTML = '';

  if (windows.length === 0) {
    windows.push({ title: 'New Window', todos: [] });
    saveWindows(windows);
  }

  windows.forEach((windowData, idx) => {
    const winEl = createWindowElement(windowData, idx);
    windowsContainer.appendChild(winEl);
  });
}

addWindowBtn.addEventListener('click', () => {
  windows.push({ title: `Window ${windows.length + 1}`, todos: [] });
  updateAndSave();
});

render();
