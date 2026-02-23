import React from 'react';
import { Image, Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import ScreenNames from '../../Navigation/ScreenNames';

export default function Header() {
  const { navigate } = useNavigation();
  function handleSettings() {
    navigate(ScreenNames.Settings);
  }
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity onPress={handleSettings}>
          <Image
            style={styles.image}
            source={require('../../assets/images/profile.jpg')}
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>MK News</Text>
      <Image
        style={styles.img}
        source={require('../../assets/images/note.png')}
      />
    </View>
  );
}
