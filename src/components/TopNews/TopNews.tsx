// // import React, { useEffect, useState } from 'react';
// // import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
// // import { styles } from './styles';
// // import axios from 'axios';
// // import { ArticleType } from '../../types/ArticleType';
// // import { getData } from '../../utils/helpers/apiService';
// // import { NavigationProp, useNavigation } from '@react-navigation/native';
// // import { MainStackParamList } from '../../Navigation/MainStack';
// // import ScreenNames from '../../Navigation/ScreenNames';
// // import StackNames from '../../Navigation/Stacks/StackNames';
// // import Ionicons from 'react-native-vector-icons/Ionicons';
// // import { useFavStore } from '../../store/useFavStore';
// // export default function TopNews() {
// //   const [articles, setArticles] = useState<ArticleType[]>([]);
// //   const { addToFavList, removeFromFavList, isFav } = useFavStore();
// //   const { navigate } =
// //     useNavigation<NavigationProp<MainStackParamList, ScreenNames.HomeScreen>>();
// //   async function getTopNews() {
// //     // const url = '/top-headlines?country=us';
// //     const url = '/everything?q=bitcoin';
// //     getData(url)
// //       .then(res => {
// //         console.log(res.data);
// //         const articles = res.data?.articles?.filter(
// //           (article: ArticleType) => article?.urlToImage !== null,
// //         );
// //         setArticles(articles);
// //       })
// //       .catch(err => console.log(err));
// //   }

// //   function goToArticleDetails(article: ArticleType) {
// //     navigate(StackNames.SharedStack, {
// //       screen: ScreenNames.ArticleDetails,
// //       params: {
// //         article,
// //       },
// //     });
// //   }

// //   // function renderItem(item: ArticleType) {
// //   //   return (
// //   //     <TouchableOpacity
// //   //       onPress={() => goToArticleDetails(item)}
// //   //       style={styles.cardCont}
// //   //     >
// //   //       <Image
// //   //         style={styles.cardArticleImage}
// //   //         source={{ uri: item.urlToImage }}
// //   //       />
// //   //       <Text style={styles.cardArticleName}>{item.title}</Text>
// //   //     </TouchableOpacity>
// //   //   );
// //   // }
// //   function renderItem(item: ArticleType) {
// //     const fav = isFav(item.url);

// //     return (
// //       <TouchableOpacity
// //         onPress={() => goToArticleDetails(item)}
// //         style={styles.cardCont}
// //       >
// //         <Image
// //           style={styles.cardArticleImage}
// //           source={{ uri: item.urlToImage }}
// //         />

// //         <TouchableOpacity
// //           style={{ position: 'absolute', top: 10, right: 10 }}
// //           onPress={() =>
// //             fav ? removeFromFavList(item.url) : addToFavList(item)
// //           }
// //         >
// //           <Ionicons
// //             name={fav ? 'heart' : 'heart-outline'}
// //             size={24}
// //             color={fav ? 'red' : 'white'}
// //           />
// //         </TouchableOpacity>

// //         <Text style={styles.cardArticleName}>{item.title}</Text>
// //       </TouchableOpacity>
// //     );
// //   }
// //   useEffect(() => {
// //     getTopNews();
// //   }, []);
// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.sectionTitle}>Top News</Text>
// //       <FlatList
// //         data={articles}
// //         renderItem={({ item }) => renderItem(item)}
// //         contentContainerStyle={styles.listContainer}
// //         showsVerticalScrollIndicator={false}
// //         scrollEnabled={false}
// //       />
// //     </View>
// //   );
// // }
// import React, { useEffect, useState } from 'react';
// import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
// import { styles } from './styles';
// import { ArticleType } from '../../types/ArticleType';
// import { getData } from '../../utils/helpers/apiService';
// import { NavigationProp, useNavigation } from '@react-navigation/native';
// import { MainStackParamList } from '../../Navigation/MainStack';
// import ScreenNames from '../../Navigation/ScreenNames';
// import StackNames from '../../Navigation/Stacks/StackNames';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { useFavStore } from '../../store/useFavStore';

// export default function TopNews() {
//   const [articles, setArticles] = useState<ArticleType[]>([]);

//   const { navigate } =
//     useNavigation<NavigationProp<MainStackParamList, ScreenNames.HomeScreen>>();

//   const { addToFavList, removeFromFavList, isFav } = useFavStore();

//   async function getTopNews() {
//     const url = '/everything?q=bitcoin';

//     try {
//       const res = await getData(url);

//       const filteredArticles = res.data?.articles?.filter(
//         (article: ArticleType) =>
//           article?.urlToImage !== null && article?.url !== undefined,
//       );

//       setArticles(filteredArticles);
//     } catch (err) {
//       console.log(err);
//     }
//   }

//   function goToArticleDetails(article: ArticleType) {
//     navigate(StackNames.SharedStack, {
//       screen: ScreenNames.ArticleDetails,
//       params: {
//         article,
//       },
//     });
//   }

//   function renderItem(item: ArticleType) {
//     const fav = item?.url ? isFav(item.url) : false;

//     return (
//       <TouchableOpacity
//         activeOpacity={0.9}
//         onPress={() => goToArticleDetails(item)}
//         style={styles.cardCont}
//       >
//         <Image
//           style={styles.cardArticleImage}
//           source={{ uri: item.urlToImage }}
//         />

//         {/* Heart Icon */}
//         <TouchableOpacity
//           activeOpacity={0.8}
//           style={{
//             position: 'absolute',
//             top: 10,
//             right: 10,
//             backgroundColor: 'rgba(0,0,0,0.4)',
//             padding: 6,
//             borderRadius: 20,
//           }}
//           onPress={() => {
//             if (!item?.url) return;

//             fav ? removeFromFavList(item.url) : addToFavList(item);
//           }}
//         >
//           <Ionicons
//             name={fav ? 'heart' : 'heart-outline'}
//             size={22}
//             color={fav ? 'red' : 'white'}
//           />
//         </TouchableOpacity>

//         <Text style={styles.cardArticleName}>{item.title}</Text>
//       </TouchableOpacity>
//     );
//   }

//   useEffect(() => {
//     getTopNews();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.sectionTitle}>Top News</Text>

//       <FlatList
//         data={articles}
//         keyExtractor={(item, index) => (item.url ? item.url : index.toString())}
//         renderItem={({ item }) => renderItem(item)}
//         contentContainerStyle={styles.listContainer}
//         showsVerticalScrollIndicator={false}
//       />
//     </View>
//   );
// }
import React, { useEffect, useState } from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { ArticleType } from '../../types/ArticleType';
import { getData } from '../../utils/helpers/apiService';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { MainStackParamList } from '../../Navigation/MainStack';
import ScreenNames from '../../Navigation/ScreenNames';
import StackNames from '../../Navigation/Stacks/StackNames';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFavStore } from '../../store/useFavStore';

export default function TopNews() {
  const [articles, setArticles] = useState<ArticleType[]>([]);

  const { navigate } =
    useNavigation<NavigationProp<MainStackParamList, ScreenNames.HomeScreen>>();

  const { addToFavList, removeFromFavList, isFav } = useFavStore();

  async function getTopNews() {
    const url = '/everything?q=bitcoin';

    try {
      const res = await getData(url);

      const filteredArticles = res.data?.articles?.filter(
        (article: ArticleType) =>
          article?.urlToImage !== null && article?.url !== undefined,
      );

      setArticles(filteredArticles);
    } catch (err) {
      console.log(err);
    }
  }

  function goToArticleDetails(article: ArticleType) {
    navigate(StackNames.SharedStack, {
      screen: ScreenNames.ArticleDetails,
      params: { article },
    });
  }

  function renderItem(item: ArticleType) {
    const fav = item?.url ? isFav(item.url) : false;

    return (
      <View style={styles.cardCont}>
        {/* الجزء اللي بيفتح التفاصيل */}
        <TouchableOpacity
          style={styles.cardContent}
          activeOpacity={0.9}
          onPress={() => goToArticleDetails(item)}
        >
          <Image
            style={styles.cardArticleImage}
            source={{ uri: item.urlToImage }}
          />

          <View style={styles.textContainer}>
            <Text numberOfLines={3} style={styles.cardArticleName}>
              {item.title}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Heart منفصل */}
        <TouchableOpacity
          style={styles.heartBtn}
          onPress={() => {
            if (!item?.url) return;
            fav ? removeFromFavList(item.url) : addToFavList(item);
          }}
        >
          <Ionicons
            name={fav ? 'heart' : 'heart-outline'}
            size={22}
            color={fav ? '#FF4D6D' : '#8E7CFF'}
          />
        </TouchableOpacity>
      </View>
    );
  }

  useEffect(() => {
    getTopNews();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Top News</Text>

      <FlatList
        data={articles}
        keyExtractor={(item, index) => (item.url ? item.url : index.toString())}
        renderItem={({ item }) => renderItem(item)}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
