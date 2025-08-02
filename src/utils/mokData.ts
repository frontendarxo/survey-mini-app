import { QuestionData } from '../types/survey';

export const questions: QuestionData[] = [
  {
    id: 1,
    title: 'какой ваш любимый цвет?',
    type: 'single',
    options: ['красный', 'синий', 'желтый', 'зеленый'],
  },
  {
    id: 2,
    title: 'Какие жанры фильмов предпочитаете',
    type: 'multiple',
    options: ['Комедия', 'Драмма', 'Фантастика', 'Триллер'],
  },
  {
    id: 3,
    title: 'Какой вид животных любите больше других?',
    type: 'single',
    options: ['Собаки', 'Коты', 'Мыши', 'Змеи', 'Кролики'],
  },
];
