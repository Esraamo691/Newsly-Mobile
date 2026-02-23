import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',

    width: 300,
  },
  whiteCont: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 10,
    marginTop: 100,
    marginBottom: 20,
    marginHorizontal: 20,
    borderRadius: 10,
  },
  redCont: {
    backgroundColor: 'rgba(255,0,0)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  deadLineText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  name: {
    marginTop: 10,
  },
  listCont: {
    marginTop: 20,
  },
});
