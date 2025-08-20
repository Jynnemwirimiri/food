import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Splashscreens from './Screens/Splashscreens';
import Homescreens from './Screens/Homescreens';

export default function App() {
  return (
   <Splashscreens/>
  //  <Homescreens/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
