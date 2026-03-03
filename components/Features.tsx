
import { View, Text, StyleSheet, FlatList } from 'react-native';

const DATA = [
  { id: '1', title: 'Fast Delivery', desc: 'Within 30 minutes.' },
  { id: '2', title: 'Expert Team', desc: 'Certified professionals.' },
  { id: '3', title: '24/7 Support', desc: 'Always here for you.' },
];

export default function Features() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Why Choose Us</Text>
      <View style={styles.grid}>
        {DATA.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.iconCircle} /> 
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f9fafb' },
  sectionTitle: { fontSize: 22, fontWeight: '700', marginBottom: 20, color: '#1f2937' },
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, width: '30%', elevation: 2 },
  cardTitle: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  cardDesc: { fontSize: 12, color: '#6b7280' },
  iconCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#e0e7ff', marginBottom: 10 }
});