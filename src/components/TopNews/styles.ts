// import { StyleSheet } from 'react-native';

// export const styles = StyleSheet.create({
//   container: {
//     marginTop: 16,
//     paddingHorizontal: 16,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     color: 'red',
//     fontWeight: 'bold',
//   },
//   listContainer: {
//     marginTop: 10,
//   },
//   cardCont: {
//     flexDirection: 'row',
//     gap: 10,
//     borderWidth: 1,
//     borderColor: 'red',
//     paddingEnd: 10,
//     borderRadius: 20,
//     overflow: 'hidden',
//     marginBottom: 10,
//   },
//   cardArticleName: {
//     textAlign: 'left',
//     flex: 1,
//     marginTop: 10,
//   },
//   cardArticleImage: {
//     width: 100,
//     height: 100,
//     borderTopLeftRadius: 20,
//     borderBottomLeftRadius: 20,
//   },
// });
import { StyleSheet } from 'react-native';
import { fonts } from '../../utils/helpers/constants';

export const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#8E7CFF',
    marginBottom: 15,
    fontFamily: fonts.Cairo,
  },

  cardCont: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 15,
    elevation: 4,
    shadowColor: '#8E7CFF',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    position: 'relative',
  },

  cardContent: {
    flexDirection: 'row',
    padding: 10,
  },

  cardArticleImage: {
    width: 100,
    height: 100,
    borderRadius: 15,
  },

  textContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },

  cardArticleName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },

  heartBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#F3F0FF',
    padding: 8,
    borderRadius: 20,
  },
});
