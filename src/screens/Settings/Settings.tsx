import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import StackNames from '../../Navigation/Stacks/StackNames';

export default function Settings() {
  const { reset } = useNavigation();

  function handleLogout() {
    reset({ index: 0, routes: [{ name: StackNames.AuthStack }] });
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileCircle}>
          <Text style={styles.profileLetter}>E</Text>
        </View>
        <Text style={styles.userName}>Esraa Mohamed</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardText}>👤 Account Information</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>🔔 Notifications</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>🌙 Dark Mode</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>🔒 Privacy & Security</Text>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
