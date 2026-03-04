import React from 'react';
import { View, Text, StyleSheet, ScrollView, Button } from 'react-native';

type Props = {
  title: string;
  text: string;
  onBack: () => void;
};

export default function ArticleScreen({ title, text, onBack }: Props) {
  return (
    <View style={styles.container}>
      <Button title="← Назад" onPress={onBack} />

      <Text style={styles.title}>{title}</Text>

      <ScrollView>
        <Text style={styles.text}>{text}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 16
  },
  text: {
    fontSize: 16,
    lineHeight: 22
  }
});
