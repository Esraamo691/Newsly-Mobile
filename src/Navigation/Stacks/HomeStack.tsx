// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import ScreenNames from '../ScreenNames';
// import HomeScreen from '../../screens/HomeScreen/HomeScreen';
// import ArticleDetails from '../../screens/ArticleDetails/ArticleDetails';
// import { ArticleType } from '../../types/ArticleType';

// const stack = createStackNavigator();

// export default function HomeStack() {
//   return (
//     <stack.Navigator screenOptions={{ headerShown: false }}>
//       <stack.Screen name={ScreenNames.HomeScreen} component={HomeScreen} />
//       <stack.Screen
//         name={ScreenNames.ArticleDetails}
//         component={ArticleDetails}
//       />
//     </stack.Navigator>
//   );
// }
// export type HomeStackParamList = {
//   [ScreenNames.HomeScreen]: undefined;
//   [ScreenNames.ArticleDetails]: { article: ArticleType };
// };
import { createStackNavigator } from '@react-navigation/stack';
import ScreenNames from '../ScreenNames';
import HomeScreen from '../../screens/HomeScreen/HomeScreen';
import ArticleDetails from '../../screens/ArticleDetails/ArticleDetails';
import { ArticleType } from '../../types/ArticleType';
import Settings from '../../screens/Settings/Settings';

export type HomeStackParamList = {
  [ScreenNames.HomeScreen]: undefined;
  [ScreenNames.ArticleDetails]: { article: ArticleType };
};

const Stack = createStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ScreenNames.HomeScreen} component={HomeScreen} />
      <Stack.Screen name={ScreenNames.Settings} component={Settings} />
    </Stack.Navigator>
  );
}
