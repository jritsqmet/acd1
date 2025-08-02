import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Calculadora from './components/Calculadora';
import Masa from './components/Masa';
import Menu from './components/Menu';

export default function App() {
  return (
    <View style={styles.container}>

   <Menu></Menu>

    </View>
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
