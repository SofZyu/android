import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Button } from 'react-native';
import { quiz } from '../data/quiz';

type Props = {
  onBack: () => void;
};

export default function QuizScreen({ onBack }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);

  const current = quiz[index];

  const score = useMemo(() => {
    let s = 0;
    for (const q of quiz) {
      if (answers[q.id] === q.correctIndex) s += 1;
    }
    return s;
  }, [answers]);

  function choose(optionIndex: number) {
    setAnswers((prev) => ({ ...prev, [current.id]: optionIndex }));
  }

  function next() {
    if (index < quiz.length - 1) setIndex(index + 1);
    else setShowResult(true);
  }

  function prev() {
    if (index > 0) setIndex(index - 1);
  }

  function restart() {
    setIndex(0);
    setAnswers({});
    setShowResult(false);
  }

  if (showResult) {
    return (
      <View style={styles.container}>
        <Button title="← Назад" onPress={onBack} />

        <Text style={styles.title}>Результат</Text>
        <Text style={styles.resultText}>
          Правильных ответов: {score} из {quiz.length}
        </Text>

        <View style={{ height: 12 }} />
        <Button title="Пройти заново" onPress={restart} />
      </View>
    );
  }

  const selected = answers[current.id];

  return (
    <View style={styles.container}>
      <Button title="← Назад" onPress={onBack} />

      <Text style={styles.title}>Тест</Text>

      <Text style={styles.counter}>
        Вопрос {index + 1} / {quiz.length}
      </Text>

      <Text style={styles.question}>{current.question}</Text>

      {current.options.map((opt, i) => {
        const isSelected = selected === i;
        return (
          <TouchableOpacity
            key={i}
            style={[styles.option, isSelected && styles.optionSelected]}
            onPress={() => choose(i)}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        );
      })}

      <View style={styles.navRow}>
        <Button title="Назад" onPress={prev} disabled={index === 0} />
        <Button
          title={index === quiz.length - 1 ? 'Завершить' : 'Далее'}
          onPress={next}
          disabled={selected === undefined}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 12 },
  counter: { fontSize: 14, opacity: 0.7, marginBottom: 12 },
  question: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  option: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    marginBottom: 10
  },
  optionSelected: {
    backgroundColor: '#c8e6c9'
  },
  optionText: { fontSize: 16 },
  navRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  resultText: { fontSize: 18, marginTop: 16 }
});
