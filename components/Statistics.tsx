import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const Statistic = () => {
  const stats = [
    { label: 'Available Services', value: '1,000' },
    { label: 'Served Clients', value: '15k+' },
    { label: 'Happy Clients', value: '87%' },
    { label: 'Service Categories', value: '30+' },
  ];

  return (
    <View style={styles.container}>
      {stats.map((item, index) => (
        <View key={index} style={[styles.statBox, index !== stats.length - 1 && styles.borderRight]}>
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop:60,
   
    backgroundColor: '#7F5AF0',
    paddingVertical: 25,
    justifyContent: 'space-around',
  },
  statBox: { alignItems: 'center', flex: 1 },
  borderRight: { borderRightWidth: 1, borderRightColor: '#fff' },
  value: { color: '#fff', fontSize: width > 768 ? 24 : 18, fontWeight: 'bold' },
  label: { color: '#fff', fontSize: 10, textAlign: 'center', marginTop: 4 },
});