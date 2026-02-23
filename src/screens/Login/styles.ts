// import { StyleSheet } from 'react-native';
// import { fonts } from '../../utils/helpers/constants';

// export const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingTop: 100,
//     paddingHorizontal: 20,
//   },
//   formCont: {
//     marginTop: 20,
//   },
//   inputCont: {
//     marginBottom: 10,
//   },
//   input: {
//     borderWidth: 2,
//     borderColor: '#ccc',
//     padding: 10,
//     borderRadius: 15,
//     marginBottom: 10,
//     fontSize: 16,
//   },

//   label: {
//     marginBottom: 5,
//     fontFamily: fonts.Cairo,
//     color: '#333',
//     fontSize: 15,
//   },
//   submitBtn: {
//     backgroundColor: 'gold',
//     alignItems: 'center',
//     paddingVertical: 7,
//     borderRadius: 10,
//     width: '100%',
//   },
//   submitText: {
//     fontFamily: fonts.CairoBold,
//     fontSize: 20,
//   },
//   title: {
//     fontFamily: fonts.CairoBold,
//     fontSize: 20,
//     marginBottom: 10,
//     textAlign: 'center',
//   },
//   note: {
//     fontFamily: fonts.CairoLight,
//     fontSize: 15,
//     marginBottom: 10,
//     textAlign: 'center',
//   },
// });
import { StyleSheet } from 'react-native';
import { fonts } from '../../utils/helpers/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  topSection: {
    height: 220,
    backgroundColor: '#8E7CFF',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: 'flex-end',
    paddingBottom: 30,
    paddingHorizontal: 20,
  },

  backText: {
    color: '#fff',
    fontSize: 14,
  },

  card: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: -35,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingHorizontal: 25,
    paddingTop: 30,
  },

  title: {
    fontFamily: fonts.CairoBold,
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 8,
  },

  note: {
    fontFamily: fonts.CairoLight,
    fontSize: 14,
    textAlign: 'center',
    color: '#777',
    marginBottom: 25,
  },

  inputCont: {
    marginBottom: 15,
  },

  input: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    padding: 14,
    borderRadius: 15,
    fontSize: 15,
    backgroundColor: '#FAFAFA',
  },

  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  optionText: {
    fontSize: 13,
    color: '#8E7CFF',
  },

  submitBtn: {
    backgroundColor: '#8E7CFF',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 25,
  },

  submitText: {
    color: '#fff',
    fontFamily: fonts.CairoBold,
    fontSize: 18,
  },

  socialText: {
    textAlign: 'center',
    color: '#999',
    marginBottom: 15,
  },

  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  signupText: {
    color: '#999',
  },

  signupLink: {
    color: '#8E7CFF',
    marginLeft: 5,
  },
});
