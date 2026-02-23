import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ScreenNames from '../ScreenNames';
import ArticleDetails from '../../screens/ArticleDetails/ArticleDetails';

const stack = createStackNavigator();

export default function SharedStack() {
  return (
    <stack.Navigator screenOptions={{ headerShown: false }}>
      <stack.Screen
        name={ScreenNames.ArticleDetails}
        component={ArticleDetails}
      />
    </stack.Navigator>
  );
}
