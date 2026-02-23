import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../../screens/Login/LoginScreen';
import FavouriteScreen from '../../screens/FavouriteScreen/FavouriteScreen';
import ScreenNames from '../ScreenNames';

const stack = createStackNavigator();

export default function AuthStack() {
  return (
    <stack.Navigator screenOptions={{ headerShown: false }}>
      <stack.Screen name={ScreenNames.LoginScreen} component={LoginScreen} />
      <stack.Screen
        name={ScreenNames.FavouriteScreen}
        component={FavouriteScreen}
      />
    </stack.Navigator>
  );
}
