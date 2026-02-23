import React from 'react';
import { ScrollView, View } from 'react-native';
import Header from '../../components/Header/Header';
import MainNews from '../../components/MainNews/MainNews';
import TopNews from '../../components/TopNews/TopNews';

export default function HomeScreen() {
  return (
    <View>
      <Header />
      <MainNews />
      <TopNews />
    </View>
  );
}
