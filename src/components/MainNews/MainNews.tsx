import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { styles } from './styles';
import axios from 'axios';
import { ArticleType } from '../../types/ArticleType';
import { getData } from '../../utils/helpers/apiService';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import ScreenNames from '../../Navigation/ScreenNames';
import { MainStackParamList } from '../../Navigation/MainStack';
import StackNames from '../../Navigation/Stacks/StackNames';

export default function MainNews() {
  const [topNews, setTopNews] = useState([]);

  const navigation = useNavigation<any>();
  function goToArticleDetails(article: ArticleType) {
    navigation.navigate(StackNames.SharedStack, {
      screen: ScreenNames.ArticleDetails,
      params: { article },
    });
  }
  function renderNews(item: any) {
    return (
      <View>
        <TouchableOpacity onPress={() => goToArticleDetails(item)}>
          <ImageBackground
            source={{ uri: item.urlToImage }}
            style={styles.container}
            resizeMode="cover"
          >
            <View style={styles.whiteCont}>
              <View style={styles.redCont}>
                <Text style={styles.deadLineText}> {item.source?.name} </Text>
              </View>

              <Text style={styles.name}>{item.title}</Text>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </View>
    );
  }

  async function getTopNews() {
    const url = '/top-headlines?country=us';
    getData(url)
      .then(res => {
        console.log(res.data);
        const articles = res.data?.articles?.filter(
          (article: ArticleType) => article?.urlToImage !== null,
        );
        setTopNews(articles);
      })
      .catch(err => console.log(err));
  }

  useEffect(() => {
    getTopNews();
  }, []);
  return (
    <View>
      <FlatList
        data={topNews}
        renderItem={({ item }) => renderNews(item)}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        contentContainerStyle={styles.listCont}
      />
    </View>
  );
}
