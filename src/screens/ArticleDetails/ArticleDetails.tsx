// import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
// import React from 'react';
// import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
// import { MainStackParamList } from '../../Navigation/MainStack';
// import ScreenNames from '../../Navigation/ScreenNames';
// import { styles } from './styles';
// import Icon from 'react-native-vector-icons/Entypo';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { HomeStackParamList } from '../../Navigation/Stacks/HomeStack';
// import { useFavStore } from '../../store/useFavStore';
// export default function ArticleDetails() {
//   const { goBack } = useNavigation();
//   const { params } =
//     useRoute<RouteProp<HomeStackParamList, ScreenNames.ArticleDetails>>();
//   const { article } = params ?? {};
//   const { description, source, title, urlToImage } = article ?? {};
//   // const { addToFavList } = useFavStore();
//   const { addToFavList, removeFromFavList, isFav } = useFavStore();
//   const fav = isFav(article?.url);
//   return (
//     <View style={styles.container}>
//       <ScrollView>
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.backBtn} onPress={goBack}>
//             <Icon name="chevron-thin-left" size={24} color="red" />
//           </TouchableOpacity>
//         </View>
//         <Image source={{ uri: urlToImage }} style={styles.coverImg} />
//         <View style={styles.dataCont}>
//           <Text style={styles.title}>{title}</Text>
//           <Text style={styles.description}>{description}</Text>
//         </View>
//       </ScrollView>
//       {/* <TouchableOpacity
//         style={styles.addToFavBtn}
//         onPress={() => addToFavList(article)}
//       >
//         <Text style={styles.addToFavText}>Add To Fav</Text>
//       </TouchableOpacity> */}
//       <TouchableOpacity
//         style={styles.addToFavBtn}
//         onPress={() =>
//           fav ? removeFromFavList(article?.url) : addToFavList(article)
//         }
//       >
//         <Ionicons
//           name={fav ? 'heart' : 'heart-outline'}
//           size={28}
//           color={fav ? 'red' : '#8E7CFF'}
//         />
//       </TouchableOpacity>
//     </View>
//   );
// }
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { MainStackParamList } from '../../Navigation/MainStack';
import ScreenNames from '../../Navigation/ScreenNames';
import { styles } from './styles';
import Icon from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { HomeStackParamList } from '../../Navigation/Stacks/HomeStack';
import { useFavStore } from '../../store/useFavStore';

export default function ArticleDetails() {
  const { goBack } = useNavigation();

  const { params } =
    useRoute<RouteProp<HomeStackParamList, ScreenNames.ArticleDetails>>();

  const { article } = params ?? {};
  const { description, title, urlToImage } = article ?? {};

  const { addToFavList, removeFromFavList, isFav } = useFavStore();

  const fav = article?.url ? isFav(article.url) : false;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={goBack}
            activeOpacity={0.7}
          >
            <Icon name="chevron-thin-left" size={24} color="#8E7CFF" />
          </TouchableOpacity>
        </View>

        {/* Image */}
        <Image source={{ uri: urlToImage }} style={styles.coverImg} />

        {/* Content Card */}
        <View style={styles.dataCard}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </ScrollView>

      {/* Favourite Button */}
      <TouchableOpacity
        style={styles.addToFavBtn}
        onPress={() => {
          if (!article?.url) return;

          fav ? removeFromFavList(article.url) : addToFavList(article);
        }}
      >
        <Ionicons
          name={fav ? 'heart' : 'heart-outline'}
          size={26}
          color={fav ? '#FF4D6D' : '#8E7CFF'}
        />
      </TouchableOpacity>
    </View>
  );
}
