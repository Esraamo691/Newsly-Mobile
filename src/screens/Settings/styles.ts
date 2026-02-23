// import { StyleSheet } from 'react-native';
// import { fonts } from '../../utils/helpers/constants';

// export const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   btn: {
//     backgroundColor: 'gold',
//     borderRadius: 10,
//     padding: 10,
//     width: '100%',
//     marginBottom: 20,
//     alignItems: 'center',
//   },
//   text: {
//     fontFamily: fonts.CairoBold,
//     fontSize: 17,
//   },
// });
import { StyleSheet } from 'react-native';
import { fonts } from '../../utils/helpers/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FA',
  },

  header: {
    height: 180,
    backgroundColor: '#8E7CFF',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  profileLetter: {
    fontSize: 30,
    fontFamily: fonts.CairoBold,
    color: '#8E7CFF',
  },

  userName: {
    color: '#fff',
    fontSize: 18,
    fontFamily: fonts.CairoBold,
  },

  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  cardText: {
    fontSize: 15,
    fontFamily: fonts.Cairo,
    color: '#333',
  },

  logoutBtn: {
    backgroundColor: '#8E7CFF',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
  },

  logoutText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: fonts.CairoBold,
  },
});
