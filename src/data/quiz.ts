export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export const quiz: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'React Native — это...',
    options: [
      'язык программирования',
      'фреймворк для мобильных приложений на React',
      'операционная система',
      'база данных'
    ],
    correctIndex: 1
  },
  {
    id: 'q2',
    question: 'Компоненты в React Native — это...',
    options: [
      'строительные блоки интерфейса',
      'виды файлов Android',
      'только кнопки',
      'параметры сборки Gradle'
    ],
    correctIndex: 0
  },
  {
    id: 'q3',
    question: 'State используется для...',
    options: [
      'хранения статичных текстов',
      'хранения данных, которые могут изменяться',
      'изменения версии Android',
      'подключения Metro'
    ],
    correctIndex: 1
  }
];

