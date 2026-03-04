export type HandbookItemItem = {
  id: string;
  title: string;
  text: string;
};

export const handbook: HandbookItem[] = [
  {
    id: 'rn',
    title: 'React Native',
    text: 'React Native — это фреймворк для создания мобильных приложений с помощью JavaScript и React.'
  },
  {
    id: 'components',
    title: 'Компоненты',
    text: 'Компоненты — это основные строительные блоки интерфейса в React Native.'
  },
  {
    id: 'state',
    title: 'State',
    text: 'State используется для хранения данных, которые могут изменяться во время работы приложения.'
  }
];
