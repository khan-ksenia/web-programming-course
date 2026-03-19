// src/mockdata.ts
import type { Question, QuestionResponse } from "../types/quiz";

// Полный список учебных вопросов
export const mockQuestions: Question[] = [
  {
    id: "1",
    type: "multiple-select",
    question: "Какой из этих языков программирования используют для фронтенда?",
    options: ["JavaScript", "Python", "C#", "Go"],
    correctAnswer: 0,
    difficulty: "easy",
  },
  {
    id: "2",
    type: "multiple-select",
    question: "Какие из перечисленных технологий относятся к базам данных?",
    options: ["MySQL", "SQLite", "React", "Node.js"],
    correctAnswer: 0, // MySQL как основной правильный, можно добавить логику фронта для нескольких правильных
    difficulty: "medium",
  },
  {
    id: "3",
    type: "essay",
    question: "Объясните, что такое REST API и зачем оно нужно.",
    correctAnswer: 0,
    difficulty: "hard",
    minLength: 50,
    maxLength: 500,
  },
];

// Вопросы для отображения студенту (без правильного ответа)
export const mockQuestionResponses: QuestionResponse[] = [
  {
    id: "1",
    type: "multiple-select",
    question: "Какой из этих языков программирования используют для фронтенда?",
    options: ["JavaScript", "Python", "C#", "Go"],
    difficulty: "easy",
    maxPoints: 15,
  },
  {
    id: "2",
    type: "multiple-select",
    question: "Какие из перечисленных технологий относятся к базам данных?",
    options: ["MySQL", "SQLite", "React", "Node.js"],
    difficulty: "medium",
    maxPoints: 15,
  },
];

// Тестовый один вопрос
export const mockSingleQuestion: Question = {
  id: "test-1",
  type: "multiple-select",
  question: "Какой язык используют для серверной части на Node.js?",
  options: ["JavaScript", "Python", "Ruby", "Java"],
  correctAnswer: 0,
  difficulty: "easy",
};

// Тестовый эссе вопрос
export const mockEssayQuestion: Question = {
  id: "essay-1",
  type: "essay",
  question: "Опишите преимущества использования TypeScript по сравнению с JavaScript.",
  correctAnswer: 0,
  difficulty: "hard",
  minLength: 100,
  maxLength: 1000,
};