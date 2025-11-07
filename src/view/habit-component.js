import { AbstractComponent } from './abstract-component.js';

function createHabitTemplate(habit, isEditing = false) {
  const { title, description, status } = habit;
  
  if (isEditing) {
    return `
      <div class="habit-item" data-habit-id="${habit.id}">
        <form class="habit-edit-form">
          <input type="text" class="habit-edit-title" value="${title}" required />
          <textarea class="habit-edit-description" rows="3">${description}</textarea>
          <select class="habit-edit-status">
            <option value="active" ${status === 'active' ? 'selected' : ''}>Активна</option>
            <option value="completed" ${status === 'completed' ? 'selected' : ''}>Завершена</option>
          </select>
          <div class="habit-actions">
            <button type="submit" class="save-btn">Сохранить</button>
            <button type="button" class="cancel-btn">Отмена</button>
          </div>
        </form>
      </div>
    `;
  }
  
  return `
    <div class="habit-item" data-habit-id="${habit.id}">
      <div class="title">${title}</div>
      <div class="description">${description}</div>
      <div class="status">Статус: ${status === 'active' ? 'Активна' : 'Завершена'}</div>
      <div class="habit-actions">
        <button class="toggle-status-btn" type="button">
          ${status === 'active' ? 'Отметить выполненной' : 'Вернуть в активные'}
        </button>
        <button class="edit-btn" type="button">Редактировать</button>
        <button class="delete-btn" type="button">Удалить</button>
      </div>
    </div>
  `;
}

export default class HabitComponent extends AbstractComponent {
  #handleDeleteClick = null;
  #handleEditClick = null;
  #handleToggleStatus = null;
  #isEditing = false;

  constructor(habit, { onDeleteClick, onEditClick, onToggleStatus }) {
    super();
    this.habit = habit;
    this.#handleDeleteClick = onDeleteClick;
    this.#handleEditClick = onEditClick;
    this.#handleToggleStatus = onToggleStatus;
    this.#setEventHandlers();
  }

  get template() {
    return createHabitTemplate(this.habit, this.#isEditing);
  }

  #setEventHandlers() {
    if (this.#isEditing) {
      this.#setEditFormHandlers();
    } else {
      this.#setViewModeHandlers();
    }
  }

  #setViewModeHandlers() {
    const deleteButton = this.element.querySelector('.delete-btn');
    const editButton = this.element.querySelector('.edit-btn');
    const toggleButton = this.element.querySelector('.toggle-status-btn');

    deleteButton.addEventListener('click', () => {
      this.#handleDeleteClick(this.habit.id);
    });

    editButton.addEventListener('click', () => {
      this.#isEditing = true;
      this.rerender();
      this.#setEditFormHandlers();
    });

    toggleButton.addEventListener('click', () => {
      this.#handleToggleStatus(this.habit.id);
    });
  }

  #setEditFormHandlers() {
    const form = this.element.querySelector('.habit-edit-form');
    const cancelButton = this.element.querySelector('.cancel-btn');

    form.addEventListener('submit', (evt) => {
      evt.preventDefault();
      
      const updatedData = {
        title: this.element.querySelector('.habit-edit-title').value.trim(),
        description: this.element.querySelector('.habit-edit-description').value.trim(),
        status: this.element.querySelector('.habit-edit-status').value
      };

      if (updatedData.title) {
        this.#handleEditClick(this.habit.id, updatedData);
        this.#isEditing = false;
      }
    });

    cancelButton.addEventListener('click', () => {
      this.#isEditing = false;
      this.rerender();
      this.#setViewModeHandlers();
    });
  }

  rerender() {
    const oldElement = this.element;
    const parent = oldElement.parentElement;
    this.removeElement();

    const newElement = this.element;
    parent.replaceChild(newElement, oldElement);

    this.#setEventHandlers();
  }
}