// // import { StyleSheet } from 'react-native';

// // export const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     marginTop: 100,
// //   },
// //   cardCont: {
// //     flexDirection: 'row',
// //     gap: 10,
// //     borderWidth: 1,
// //     borderColor: 'red',
// //     paddingEnd: 10,
// //     borderRadius: 20,
// //     overflow: 'hidden',
// //     marginBottom: 10,
// //   },
// //   cardArticleName: {
// //     textAlign: 'left',
// //     flex: 1,
// //     marginTop: 10,
// //   },
// //   cardArticleImage: {
// //     width: 100,
// //     height: 100,
// //     borderTopLeftRadius: 20,
// //     borderBottomLeftRadius: 20,
// //   },
// // });
// import { StyleSheet } from 'react-native';
// import { fonts } from '../../utils/helpers/constants';

// export const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F4F5FF',
//     padding: 20,
//   },

//   title: {
//     fontSize: 24,
//     fontFamily: fonts.CairoBold,
//     color: '#8E7CFF',
//     marginBottom: 20,
//   },

//   cardCont: {
//     backgroundColor: '#fff',
//     borderRadius: 25,
//     marginBottom: 15,
//     elevation: 6,
//     shadowColor: '#8E7CFF',
//     shadowOpacity: 0.2,
//     shadowRadius: 10,
//   },

//   cardInner: {
//     flexDirection: 'row',
//     padding: 12,
//   },

//   cardArticleImage: {
//     width: 90,
//     height: 90,
//     borderRadius: 20,
//   },

//   textCont: {
//     flex: 1,
//     justifyContent: 'center',
//     marginLeft: 12,
//   },

//   cardArticleName: {
//     fontSize: 15,
//     fontFamily: fonts.CairoBold,
//     color: '#333',
//   },

//   emptyCont: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   emptyText: {
//     fontSize: 16,
//     color: '#999',
//     fontFamily: fonts.Cairo,
//   },
// });
import { StyleSheet } from 'react-native';
import { fonts } from '../../utils/helpers/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FF',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontFamily: fonts.CairoBold,
    color: '#8E7CFF',
    marginBottom: 20,
  },

  cardCont: {
    backgroundColor: '#fff',
    borderRadius: 25,
    marginBottom: 18,
    elevation: 6,
    shadowColor: '#8E7CFF',
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  cardInner: {
    flexDirection: 'row',
    padding: 14,
    alignItems: 'center',
  },

  cardArticleImage: {
    width: 90,
    height: 90,
    borderRadius: 20,
  },

  textCont: {
    flex: 1,
    marginLeft: 12,
  },

  cardArticleName: {
    fontSize: 15,
    fontFamily: fonts.CairoBold,
    color: '#222',
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 5,
  },

  metaText: {
    fontSize: 12,
    color: '#8E7CFF',
  },

  heartIcon: {
    marginRight: 10,
  },

  emptyCont: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 120,
  },

  emptyText: {
    marginTop: 15,
    fontSize: 16,
    color: '#999',
    fontFamily: fonts.Cairo,
  },
});
