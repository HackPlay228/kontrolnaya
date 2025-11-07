import { habits } from '../../mock.js';

export default class HabitsModel {
  #habits = habits;

  get habits() {
    return this.#habits;
  }

  addHabit(habitData) {
    const newHabit = {
      id: Date.now().toString(),
      title: habitData.title,
      description: habitData.description,
      status: habitData.status
    };
    
    this.#habits.push(newHabit);
    return newHabit;
  }

  deleteHabit(habitId) {
    this.#habits = this.#habits.filter(habit => habit.id !== habitId);
  }

  updateHabit(habitId, updatedData) {
    const habitIndex = this.#habits.findIndex(habit => habit.id === habitId);
    if (habitIndex !== -1) {
      this.#habits[habitIndex] = { ...this.#habits[habitIndex], ...updatedData };
      return this.#habits[habitIndex];
    }
    return null;
  }

  toggleHabitStatus(habitId) {
    const habit = this.#habits.find(habit => habit.id === habitId);
    if (habit) {
      habit.status = habit.status === 'active' ? 'completed' : 'active';
      return habit;
    }
    return null;
  }
}