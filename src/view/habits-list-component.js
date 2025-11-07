import { AbstractComponent } from './abstract-component.js';

function createHabitsListTemplate() {
  return `
    <div class="habits-list-container">
      <!-- Список привычек будет рендериться здесь -->
    </div>
  `;
}

export default class HabitsListComponent extends AbstractComponent {
  constructor() {
    super();
  }

  get template() {
    return createHabitsListTemplate();
  }
}