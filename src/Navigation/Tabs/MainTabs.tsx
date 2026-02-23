import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import ScreenNames from '../ScreenNames';
import FavouriteScreen from '../../screens/FavouriteScreen/FavouriteScreen';
import IonicIcons from 'react-native-vector-icons/Ionicons';
import StackNames from '../Stacks/StackNames';
import HomeStack from '../Stacks/HomeStack';

const MyTabs = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <MyTabs.Navigator screenOptions={{ headerShown: false }}>
      <MyTabs.Screen
        name={StackNames.HomeStack}
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => (
            <IonicIcons name="home" size={20} color={color} />
          ),
          tabBarActiveTintColor: '#8E7CFF',
          tabBarInactiveTintColor: 'gray',
        }}
      />
      <MyTabs.Screen
        name={ScreenNames.FavouriteScreen}
        component={FavouriteScreen}
        options={{
          tabBarLabel: 'Favourite',
          tabBarIcon: ({ color }) => (
            <IonicIcons name="heart" size={20} color={color} />
          ),
          tabBarActiveTintColor: '#8E7CFF',
          tabBarInactiveTintColor: 'gray',
        }}
      />
    </MyTabs.Navigator>
  );
}
