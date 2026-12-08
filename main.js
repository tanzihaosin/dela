'use strict';

const tasks = [];

const todoList = document.querySelector('#todo-list');
const todoItem = document.querySelector('#todo-item');
const todoInput = document.querySelector('#todo-input');
const todoButton = document.querySelector('#todo-button');

function createTodoItem({ id, title, isComplete = false }) {
  const li = todoItem.content.firstElementChild.cloneNode(true);
  const checkbox = li.querySelector('.todo__item-checkbox');

  li.dataset.id = id;
  li.querySelector('.todo__item-title').textContent = title;
  li.querySelector('.todo__item-label').setAttribute('for', id);
  checkbox.checked = isComplete;
  checkbox.setAttribute('id', id);
  checkbox.addEventListener('change', () => console.log(checkbox.checked));
  li.classList.toggle('complete', isComplete);

  return li;
}

todoButton.addEventListener('click', () => {
  todoList.append(
    createTodoItem({
      id: crypto.randomUUID(),
      title: todoInput.value,
      isComplete: todoInput.checked,
    }),
  );
  todoInput.value = '';
});
