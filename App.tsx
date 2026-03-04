import React from 'react';
import { SafeAreaView } from 'react-native';
import HandbookScreen from './src/screens/HandbookScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HandbookScreen />
    </SafeAreaView>
  );
}
