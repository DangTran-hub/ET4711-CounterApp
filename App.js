import { useState } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [count, setCount] = useState(0);

  const tang = () => setCount((c) => c + 1);
  const tangNam = () => setCount((c) => c + 5);
  const giam = () => setCount((c) => Math.max(0, c - 1));
  const datLai = () => setCount(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bộ đếm</Text>

      <Text style={styles.count}>{count}</Text>

      <Text style={styles.message}>
        {count >= 10 ? 'Đã đạt mục tiêu' : 'Tiếp tục cố gắng'}
      </Text>

      <View style={styles.row}>
        <Pressable
          style={({ pressed }) => [styles.button, styles.minus, pressed && styles.pressed]}
          onPress={giam}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.button, styles.plus, pressed && styles.pressed]}
          onPress={tang}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>

      <Pressable
        style={({ pressed }) => [styles.plusFiveButton, pressed && styles.pressed]}
        onPress={tangNam}
      >
        <Text style={styles.buttonText}>+5</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}
        onPress={datLai}
      >
        <Text style={styles.resetText}>Đặt lại</Text>
      </Pressable>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  count: {
    fontSize: 96,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 32,
  },
  message: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 24,
  },
  plusFiveButton: {
    width: 120,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  button: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: { backgroundColor: '#22C55E' },
  minus: { backgroundColor: '#EF4444' },
  buttonText: {
    fontSize: 44,
    color: '#fff',
    fontWeight: '700',
    lineHeight: 50,
  },
  resetButton: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#6B7280',
  },
  resetText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
  },
  pressed: { opacity: 0.6 },
});