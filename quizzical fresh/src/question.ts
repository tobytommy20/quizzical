export type Question = {
  id: number;
  question: string;
  answers: string[];
  correctAnswer: string;
};

const questions: Question[] = [
  {
    id: 1,
    question: "How would one say goodbye in Spanish",
    answers: ["Adios", "Hola", "Au Revoir", "Salir"],
    correctAnswer: "Adios",
  },
  {
    id: 2,
    question:
      "Which best selling toy of 1983 caused hysteria, resulting in riots breaking in stores?",
    answers: [
      "Cabbage Patch Kids",
      "Transformers",
      "Care Bears",
      "Rubik's Cube",
    ],
    correctAnswer: "Care Bears",
  },
  {
    id: 3,
    question: "What is the hottest planet in our Solar System?",
    answers: ["Mercury", "Venus", "Mars", "Saturn"],
    correctAnswer: "Venus",
  },
  {
    id: 4,
    question: "In which country was the Caesar salad invented?",
    answers: ["Italy", "Portugal", "Mexico", "France"],
    correctAnswer: "Mexico",
  },
  {
    id: 5,
    question: "How many hearts does an octopus have?",
    answers: ["One", "Two", "Three", "Four"],
    correctAnswer: "Three",
  },
];

export default questions;
