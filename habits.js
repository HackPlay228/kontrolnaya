import HabitsPresenter from './src/presenter/habits-presenter.js';
import HabitsModel from './src/model/habits-model.js';

const habitsContainer = document.querySelector('#habit-list');
const formContainer = document.querySelector('.habit-form');
const filterContainer = document.querySelector('.habit-filter'); 
const habitsModel = new HabitsModel();

const habitsPresenter = new HabitsPresenter({
  habitsContainer: habitsContainer,
  formContainer: formContainer,
  filterContainer: filterContainer,
  habitsModel: habitsModel
});

habitsPresenter.init();