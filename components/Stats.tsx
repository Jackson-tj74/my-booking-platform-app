

import { View, Text, StyleSheet } from 'react-native';

export default function Stats() {
  return (
    <View style={styles.container}>
      <View style={styles.statBox}>
        <Text style={styles.number}>12K+</Text>
        <Text style={styles.label}>Happy Users</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.number}>4.9</Text>
        <Text style={styles.label}>Rating</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.number}>24hr</Text>
        <Text style={styles.label}>Response</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 30, borderTopWidth: 1, borderColor: '#eee' },
  statBox: { alignItems: 'center' },
  number: { fontSize: 24, fontWeight: '800', color: '#6366f1' },
  label: { fontSize: 12, color: '#9ca3af', marginTop: 4, textTransform: 'uppercase' }
});