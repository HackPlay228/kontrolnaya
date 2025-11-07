import { AbstractComponent } from './abstract-component.js';

function createFormAddHabitTemplate() {
  return `
    <form class="habit-form__form">
      <label for="habit-name">Название привычки:</label>
      <input type="text" id="habit-name" placeholder="Например, Утренняя зарядка" required />
      
      <label for="habit-description">Описание:</label>
      <textarea id="habit-description" placeholder="Описание привычки" rows="3"></textarea>

      <label for="habit-status">Статус привычки:</label>
      <select id="habit-status" required>
        <option value="active">Активна</option>
        <option value="completed">Завершена</option>
      </select>

      <button type="submit">Добавить Привычку</button>
    </form>
  `;
}

export default class FormAddHabitComponent extends AbstractComponent {
  #handleFormSubmit = null;

  constructor({onFormSubmit}) {
    super();
    this.#handleFormSubmit = onFormSubmit;
    this.#setFormHandler();
  }

  get template() {
    return createFormAddHabitTemplate();
  }

  #setFormHandler() {
    this.element.addEventListener('submit', (evt) => {
      evt.preventDefault();
      
      const habitData = {
        title: this.element.querySelector('#habit-name').value.trim(),
        description: this.element.querySelector('#habit-description').value.trim(),
        status: this.element.querySelector('#habit-status').value
      };

      if (habitData.title) {
        this.#handleFormSubmit(habitData);
        this.#clearForm();
      }
    });
  }

  #clearForm() {
    this.element.querySelector('#habit-name').value = '';
    this.element.querySelector('#habit-description').value = '';
    this.element.querySelector('#habit-status').value = 'active';
  }
}