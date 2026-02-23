import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AuthStack from './Stacks/AuthStack';
import StackNames from './Stacks/StackNames';
import MainTabs from './Tabs/MainTabs';
import SharedStack from './Stacks/SharedStacks';
const Stack = createStackNavigator<MainStackParamList>();
export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={StackNames.AuthStack} component={AuthStack} />
      <Stack.Screen name={StackNames.MainTabs} component={MainTabs} />
      <Stack.Screen name={StackNames.SharedStack} component={SharedStack} />
    </Stack.Navigator>
  );
}
export type MainStackParamList = {
  [StackNames.AuthStack]: undefined;
  [StackNames.MainTabs]: undefined;
};
