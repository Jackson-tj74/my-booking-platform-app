import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import { Feather } from "@expo/vector-icons";

// 1. Amakuru y'ibyo mukora (Service Data)
const SERVICES = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Tukuremera imbuga za interineti zigezweho kandi zivuta vuba.',
    icon: 'code',
  },
  {
    id: '2',
    title: 'Mobile Apps',
    description: 'Tukuremera porogaramu za telefoni (Android & iOS) zikora neza.',
    icon: 'smartphone',
  },
  {
    id: '3',
    title: 'UI/UX Design',
    description: 'Igishushanyo mbonera cyiza kandi cyorohera abagikoresha.',
    icon: 'layers',
  },
  {
    id: '4',
    title: 'Digital Marketing',
    description: 'Kwamamaza ibikorwa byanyu bikanasanga abantu benshi.',
    icon: 'trending-up',
  },
];

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = width > 768 ? (width - 100) / 3 : width - 40;

const AvailableServices = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.subtitle}>Ibyo Tukora</Text>
        <Text style={styles.title}>Serivisi Tuzobereyeho</Text>
        <View style={styles.underline} />
      </View>

      <View style={styles.servicesGrid}>
        {SERVICES.map((item) => (
          <View key={item.id} style={[styles.card, { width: COLUMN_WIDTH }]}>
            <View style={styles.iconCircle}>
              <Feather name={item.icon as any} size={30} color="#7F5AF0" />
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
            
            <TouchableOpacity style={styles.learnMore}>
              <Text style={styles.learnMoreText}>Soma birambuye</Text>
              <Feather name="arrow-right" size={16} color="#7F5AF0" />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerSection: {
    padding: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  subtitle: {
    color: '#7F5AF0',
    fontWeight: 'bold',
    fontSize: 14,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a1a1a',
    marginTop: 5,
  },
  underline: {
    width: 60,
    height: 4,
    backgroundColor: '#7F5AF0',
    marginTop: 10,
    borderRadius: 2,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
    gap: 20,
    marginBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    // Shadow kuri iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    // Shadow kuri Android
    elevation: 5,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3EFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  cardDescription: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  learnMore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  learnMoreText: {
    color: '#7F5AF0',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default AvailableServices;