import { StyleSheet } from 'react-native';
import { fonts } from '../../utils/helpers/constants';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  img: {
    width: 35,
    height: 35,
  },
  image: {
    width: 35,
    height: 35,
    borderRadius: 50,
  },
  content: {
    padding: 2,
    borderColor: 'rgb(100,0,250)',
    borderWidth: 3,
    borderStyle: 'solid',
    borderRadius: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8E7CFF',
    fontFamily: fonts.Cairo,
  },
});
