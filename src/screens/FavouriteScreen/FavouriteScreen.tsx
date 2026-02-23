// import React from 'react';
// import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
// import { styles } from './styles';
// import { useNavigation } from '@react-navigation/native';
// import ScreenNames from '../../Navigation/ScreenNames';
// import StackNames from '../../Navigation/Stacks/StackNames';
// import { useFavStore } from '../../store/useFavStore';
// import { ArticleType } from '../../types/ArticleType';

// export default function FavouriteScreen() {
//   const { navigate } = useNavigation();
//   const { favList } = useFavStore();
//   // function renderItem(article: ArticleType) {
//   //   return (
//   //     // <TouchableOpacity
//   //     //   style={styles.articleCard}
//   //     //   onPress={() => navigate(ScreenNames.ArticleDetails, { article })}
//   //     // >
//   //     //   <Text style={styles.title}>{article.title}</Text>
//   //     // </TouchableOpacity>
//   //   );
//   // }
//   function renderItem(item: ArticleType) {
//     return (
//       <TouchableOpacity
//         onPress={() => goToArticleDetails(item)}
//         style={styles.cardCont}
//       >
//         <Image
//           style={styles.cardArticleImage}
//           source={{ uri: item.urlToImage }}
//         />
//         <Text style={styles.cardArticleName}>{item.title}</Text>
//       </TouchableOpacity>
//     );
//   }
//   return (
//     <View style={styles.container}>
//       <FlatList data={favList} renderItem={({ item }) => renderItem(item)} />
//     </View>
//   );
// }
import React, { useRef, useEffect } from 'react';
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';

import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import ScreenNames from '../../Navigation/ScreenNames';
import StackNames from '../../Navigation/Stacks/StackNames';
import { useFavStore } from '../../store/useFavStore';
import { ArticleType } from '../../types/ArticleType';

import Ionicons from 'react-native-vector-icons/Ionicons';

export default function FavouriteScreen() {
  const { navigate } = useNavigation<any>();
  const { favList } = useFavStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(fadeAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 40,
    }).start();
  }, []);

  function goToArticleDetails(article: ArticleType) {
    navigate(StackNames.SharedStack, {
      screen: ScreenNames.ArticleDetails,
      params: { article },
    });
  }

  function renderItem({ item }: { item: ArticleType }) {
    return (
      <Animated.View
        style={[
          styles.cardCont,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => goToArticleDetails(item)}
          style={styles.cardInner}
        >
          <Image
            style={styles.cardArticleImage}
            source={{ uri: item.urlToImage }}
          />

          <View style={styles.textCont}>
            <Text numberOfLines={2} style={styles.cardArticleName}>
              {item.title}
            </Text>

            <View style={styles.metaRow}>
              <Ionicons name="newspaper-outline" size={14} color="#8E7CFF" />
              <Text style={styles.metaText}>Saved Article</Text>
            </View>
          </View>

          <Ionicons
            name="heart"
            size={20}
            color="#FF4D6D"
            style={styles.heartIcon}
          />
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>❤️ Favourite News</Text>

      {favList.length === 0 ? (
        <View style={styles.emptyCont}>
          <Ionicons name="heart-outline" size={60} color="#8E7CFF" />
          <Text style={styles.emptyText}>No Favourite Articles Yet</Text>
        </View>
      ) : (
        <FlatList
          data={favList}
          keyExtractor={(item, index) =>
            item.url ? item.url : index.toString()
          }
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
