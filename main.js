'use strict';

document.addEventListener('DOMContentLoaded', () => {
  let tasks = JSON.parse(localStorage.getItem('todos')) || [];

  const todoList = document.querySelector('#todo-list');
  const todoItem = document.querySelector('#todo-item');
  const todoInput = document.querySelector('#todo-input');
  const todoButton = document.querySelector('#todo-button');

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
      li.classList.toggle('complete', todo.isComplete);
      saveInStorage();
    });

    deleteButton.addEventListener('click', () => {
      deleteTodoItem(todo.id);
      li.remove();
    });

    return li;
  }

  function saveInStorage() {
    localStorage.setItem('todos', JSON.stringify(tasks));
  }

  // Удаление задачи
  function deleteTodoItem(id) {
    tasks = tasks.filter((todo) => todo.id !== id);
    saveInStorage();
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
    todoList.append(createTodoItem(dataTodo));
    todoInput.value = '';
    todoInput.focus();
  }

  todoButton.addEventListener('click', addTodoItem);

  todoInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') addTodoItem();
  });

  tasks.forEach((todo) => todoList.append(createTodoItem(todo)));
});
