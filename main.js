'use strict';

const tasks = [];

const todoList = document.querySelector('#todo-list');
const todoItem = document.querySelector('#todo-item');
const todoInput = document.querySelector('#todo-input');
const todoButton = document.querySelector('#todo-button');

function createTodoItem({ id, title }) {
  const li = todoItem.content.firstElementChild.cloneNode(true);
  const checkbox = li.querySelector('.todo__item-checkbox');
  const deleteButton = li.querySelector('.todo__item-delete');

  li.dataset.id = id;
  li.querySelector('.todo__item-title').textContent = title;
  li.querySelector('.todo__item-label').setAttribute('for', id);
  checkbox.setAttribute('id', id);
  checkbox.addEventListener('change', () => li.classList.toggle('complete'));
  // deleteButton.addEventListener('click', () => tasks.filter((todo) => todo.id === id));

  return li;
}

// Клик по кнопке "Добавить"
todoButton.addEventListener('click', () => {
  tasks.push(
    createTodoItem({
      id: crypto.randomUUID(),
      title: todoInput.value,
    }),
  );
  tasks.forEach((todo) => todoList.append(todo));
  todoInput.value = '';
});
