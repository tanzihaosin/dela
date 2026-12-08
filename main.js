'use strict';

document.addEventListener('DOMContentLoaded', () => {
  let tasks = JSON.parse(localStorage.getItem('todos')) || [];
  let currentFilter = 'all';
  let searchValue = '';

  const todoList = document.querySelector('#todo-list');
  const todoItem = document.querySelector('#todo-item');
  const todoInput = document.querySelector('#todo-input');
  const todoForm = document.querySelector('#todo-form');
  const searchForm = document.querySelector('#search-form');
  const searchInput = document.querySelector('#search-input');
  const filterButtons = document.querySelectorAll('.filters__button');

  function addTapListener(element, callback) {
    let startY = 0;

    element.addEventListener(
      'touchstart',
      (event) => {
        startY = event.touches[0].clientY;
      },
      { passive: true },
    );

    element.addEventListener('touchend', (event) => {
      if (Math.abs(event.changedTouches[0].clientY - startY) > 10) return;

      event.preventDefault();
      callback();
    });

    element.addEventListener('click', callback);
  }

  function createTodoItem(todo) {
    const li = todoItem.content.firstElementChild.cloneNode(true);
    const checkbox = li.querySelector('.todo__item-checkbox');
    const deleteButton = li.querySelector('.todo__item-delete');

    li.dataset.id = todo.id;
    li.querySelector('.todo__item-title').textContent = todo.title;
    checkbox.checked = todo.isComplete;
    li.classList.toggle('complete', todo.isComplete);

    checkbox.addEventListener('change', () => {
      todo.isComplete = checkbox.checked;
      saveInStorage();
      renderTodoList();
    });

    addTapListener(deleteButton, () => deleteTodoItem(todo.id));

    return li;
  }

  function saveInStorage() {
    localStorage.setItem('todos', JSON.stringify(tasks));
  }

  // Задачи с учетом фильтра и поиска
  function getFilteredTasks() {
    return tasks.filter((todo) => {
      const isMatchSearch = todo.title.toLowerCase().includes(searchValue);

      if (currentFilter === 'active') return isMatchSearch && !todo.isComplete;
      if (currentFilter === 'completed') return isMatchSearch && todo.isComplete;

      return isMatchSearch;
    });
  }

  // Отрисовка списка
  function renderTodoList() {
    todoList.innerHTML = '';
    getFilteredTasks().forEach((todo) => todoList.append(createTodoItem(todo)));
  }

  // Удаление задачи
  function deleteTodoItem(id) {
    tasks = tasks.filter((todo) => todo.id !== id);
    saveInStorage();
    renderTodoList();
  }

  // Добавление задачи
  function addTodoItem() {
    const title = todoInput.value.trim();
    if (!title) return;

    const dataTodo = {
      id: crypto.randomUUID(),
      title,
      isComplete: false,
    };

    tasks.push(dataTodo);
    saveInStorage();
    renderTodoList();
    todoInput.value = '';
    todoInput.focus();
  }

  todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addTodoItem();
  });

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
  });

  // Поиск
  searchInput.addEventListener('input', () => {
    searchValue = searchInput.value.trim().toLowerCase();
    renderTodoList();
  });

  // Фильтры
  filterButtons.forEach((button) => {
    addTapListener(button, () => {
      filterButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      currentFilter = button.dataset.filter;
      renderTodoList();
    });
  });

  renderTodoList();
});
