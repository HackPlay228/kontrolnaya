import { AbstractComponent } from './abstract-component.js';

function createFilterTemplate(currentFilter) {
  return `
    <div class="habit-filter__content">
      <label for="status-filter">Фильтр по статусу:</label>
      <select id="status-filter">
        <option value="all" ${currentFilter === 'all' ? 'selected' : ''}>Все</option>
        <option value="active" ${currentFilter === 'active' ? 'selected' : ''}>Активные</option>
        <option value="completed" ${currentFilter === 'completed' ? 'selected' : ''}>Завершенные</option>
      </select>
    </div>
  `;
}

export default class FilterComponent extends AbstractComponent {
  #currentFilter = 'all';
  #handleFilterChange = null;

  constructor({ onFilterChange }) {
    super();
    this.#handleFilterChange = onFilterChange;
    this.#setFilterHandler();
  }

  get template() {
    return createFilterTemplate(this.#currentFilter);
  }

  #setFilterHandler() {
    this.element.addEventListener('change', (evt) => {
      if (evt.target.id === 'status-filter') {
        this.#currentFilter = evt.target.value;
        this.#handleFilterChange(this.#currentFilter);
      }
    });
  }
}