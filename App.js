import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { cartTotal } from './src/cart';

const items = [
  { name: 'Coffee beans', price: 10, qty: 2 },
  { name: 'Mug', price: 5, qty: 1 },
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>rn-release-lab</Text>
      <Text>Cart total: ${cartTotal(items)}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
});
