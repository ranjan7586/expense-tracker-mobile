import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Tracker</Text>

      <View style={styles.card}>
        <Text style={styles.amount}>₹ 12,450</Text>
        <Text style={styles.label}>Total Expenses</Text>
      </View>

      <Pressable style={styles.button} onPress={() => { router.push('/add-expense') }}>
        <Text style={styles.buttonText}>Add Expense</Text>
      </Pressable>
      <Pressable style={styles.aboutButton} onPress={() => { router.push('/about-us') }}>
        <Text style={styles.buttonText}>About Us</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 25,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1e293b',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  amount: {
    fontSize: 32,
    color: '#22c55e',
    fontWeight: 'bold',
  },
  label: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  aboutButton: {
    marginTop: 10,
    backgroundColor: 'green',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
