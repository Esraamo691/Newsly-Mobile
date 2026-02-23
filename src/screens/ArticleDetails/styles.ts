// import { StyleSheet } from 'react-native';
// import { fonts } from '../../utils/helpers/constants';

// export const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#fff',
//   },
//   header: {
//     backgroundColor: '#fff',
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//   },
//   backBtn: {
//     backgroundColor: '#200',
//     alignSelf: 'flex-start',
//     padding: 10,
//     borderRadius: 10,
//   },
//   goBackText: {
//     color: '#fff',
//   },
//   coverImg: {
//     height: 200,
//     resizeMode: 'cover',
//     marginBottom: 20,
//   },
//   dataCont: {
//     paddingHorizontal: 16,
//   },
//   title: {
//     fontWeight: 'bold',
//     fontSize: 20,
//     marginBottom: 10,
//     fontFamily: fonts.CairoBold,
//   },
//   description: {
//     fontFamily: fonts.Cairo,
//   },
//   // addToFavBtn: {
//   //   backgroundColor: 'gold',
//   //   padding: 10,
//   //   borderRadius: 10,
//   //   marginTop: 10,
//   //   marginBottom: 20,
//   //   width: '100%',
//   //   alignItems: 'center',
//   //   justifyContent: 'center',
//   // },
//   addToFavBtn: {
//     position: 'absolute',
//     bottom: 30,
//     right: 20,
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 50,
//     elevation: 5,
//   },
//   addToFavText: {
//     color: '#000',
//     fontFamily: fonts.CairoBold,
//   },
// });
import { StyleSheet } from 'react-native';
import { fonts } from '../../utils/helpers/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FF',
  },

  header: {
    padding: 20,
    paddingTop: 30,
    paddingBottom: 50,
    backgroundColor: '#8E7CFF',
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  backBtn: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#8E7CFF',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
  },

  coverImg: {
    width: '90%',
    height: 220,
    alignSelf: 'center',
    borderRadius: 25,
    marginTop: -30,
    marginBottom: 20,
  },

  dataCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    padding: 20,
    borderRadius: 25,
    elevation: 4,
    shadowColor: '#8E7CFF',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  title: {
    fontFamily: fonts.CairoBold,
    fontSize: 22,
    marginBottom: 12,
    color: '#333',
  },

  description: {
    fontFamily: fonts.Cairo,
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
  },

  addToFavBtn: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
});
