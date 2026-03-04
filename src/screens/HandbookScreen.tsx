import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button } from 'react-native';
import { handbook } from '../data/handbook';
import ArticleScreen from './ArticleScreen';
import QuizScreen from './QuizScreen';

type Mode = 'menu' | 'handbook' | 'quiz';

export default function HandbookScreen() {
  const [mode, setMode] = useState<Mode>('menu');
  const [selectedItem, setSelectedItem] = useState<null | typeof handbook[0]>(null);

  // Статья
  if (selectedItem) {
    return (
      <ArticleScreen
        title={selectedItem.title}
        text={selectedItem.text}
        onBack={() => setSelectedItem(null)}
      />
    );
  }

  // Тест
  if (mode === 'quiz') {
    return <QuizScreen onBack={() => setMode('menu')} />;
  }

  // Справочник (список)
  if (mode === 'handbook') {
    return (
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Button title="← Меню" onPress={() => setMode('menu')} />
          <Text style={styles.title}>Справочник</Text>
        </View>

        <FlatList
          data={handbook}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => setSelectedItem(item)}
            >
              <Text style={styles.itemTitle}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

  // Меню
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LabRN: Справочник + Тест</Text>

      <TouchableOpacity style={styles.bigBtn} onPress={() => setMode('handbook')}>
        <Text style={styles.bigBtnText}>📚 Справочник</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.bigBtn} onPress={() => setMode('quiz')}>
        <Text style={styles.bigBtnText}>📝 Тест</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>
        Выбери режим. В тесте нужно ответить на все вопросы, затем будет результат.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  bigBtn: {
    padding: 18,
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    marginBottom: 12
  },
  bigBtnText: { fontSize: 18 },
  hint: { marginTop: 12, fontSize: 14, opacity: 0.7 },
  item: {
    padding: 16,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    marginBottom: 12
  },
  itemTitle: { fontSize: 18 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12
  }
});
