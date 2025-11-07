// src/presenter/habits-presenter.js
import HabitsListComponent from '../view/habits-list-component.js';
import HabitComponent from '../view/habit-component.js';
import FormAddHabitComponent from '../view/form-add-habit-component.js';
import FilterComponent from '../view/filter-component.js';
import { render } from '../framework/render.js';

export default class HabitsPresenter {
  #habitsContainer = null;
  #formContainer = null;
  #filterContainer = null;
  #habitsModel = null;
  #habitsListComponent = new HabitsListComponent();
  #habits = [];
  #currentFilter = 'all';

  constructor({ habitsContainer, formContainer, filterContainer, habitsModel }) {
    this.#habitsContainer = habitsContainer;
    this.#formContainer = formContainer;
    this.#filterContainer = filterContainer;
    this.#habitsModel = habitsModel;
  }

  init() {
    this.#habits = [...this.#habitsModel.habits];
    
    this.#renderForm();
    this.#renderFilter();
    this.#renderHabitsList();
    this.#renderHabits();
  }

  #renderForm() {
    const formComponent = new FormAddHabitComponent({
      onFormSubmit: this.#handleFormSubmit.bind(this)
    });
    render(formComponent, this.#formContainer);
  }

  #renderFilter() {
    const filterComponent = new FilterComponent({
      onFilterChange: this.#handleFilterChange.bind(this)
    });
    render(filterComponent, this.#filterContainer);
  }

  #renderHabitsList() {
    render(this.#habitsListComponent, this.#habitsContainer);
  }

  #renderHabits() {
    this.#habitsListComponent.element.innerHTML = '';
    
    const filteredHabits = this.#getFilteredHabits();
    
    filteredHabits.forEach((habit) => {
      const habitComponent = new HabitComponent(habit, {
        onDeleteClick: this.#handleDeleteHabit.bind(this),
        onEditClick: this.#handleEditHabit.bind(this),
        onToggleStatus: this.#handleToggleStatus.bind(this)
      });
      render(habitComponent, this.#habitsListComponent.element);
    });
  }

  #getFilteredHabits() {
    switch (this.#currentFilter) {
      case 'active':
        return this.#habits.filter(habit => habit.status === 'active');
      case 'completed':
        return this.#habits.filter(habit => habit.status === 'completed');
      default:
        return this.#habits;
    }
  }

  #handleFormSubmit(habitData) {
    const newHabit = this.#habitsModel.addHabit(habitData);
    this.#habits.push(newHabit);
    this.#renderHabits();
  }

  #handleDeleteHabit(habitId) {
    this.#habitsModel.deleteHabit(habitId);
    this.#habits = this.#habits.filter(habit => habit.id !== habitId);
    this.#renderHabits();
  }

  #handleEditHabit(habitId, updatedData) {
    const updatedHabit = this.#habitsModel.updateHabit(habitId, updatedData);
    if (updatedHabit) {
      const habitIndex = this.#habits.findIndex(habit => habit.id === habitId);
      this.#habits[habitIndex] = updatedHabit;
      this.#renderHabits();
    }
  }

  #handleToggleStatus(habitId) {
    const updatedHabit = this.#habitsModel.toggleHabitStatus(habitId);
    if (updatedHabit) {
      const habitIndex = this.#habits.findIndex(habit => habit.id === habitId);
      this.#habits[habitIndex] = updatedHabit;
      this.#renderHabits();
    }
  }

  #handleFilterChange(filterType) {
    this.#currentFilter = filterType;
    this.#renderHabits();
  }
}