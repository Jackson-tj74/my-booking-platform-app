
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footerContainer}>
      <Text style={styles.footerLogo}>Community</Text>
      <Text style={styles.slogan}>Bringing people together through service.</Text>
      
      <View style={styles.socialRow}>
        {['Twitter', 'Instagram', 'LinkedIn'].map((link) => (
          <TouchableOpacity key={link}>
            <Text style={styles.socialLink}>{link}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.divider} />

      <Text style={styles.copyright}>
        © 2026 Community. All rights reserved.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footerContainer: {
    backgroundColor: '#16161a', // Dark theme footer for a premium feel
    padding: 40,
    alignItems: 'center',
  },
  footerLogo: {
    color: '#ffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  slogan: {
    color: '#94a1b2',
    textAlign: 'center',
    marginBottom: 20,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  socialLink: {
    color: '#7F5AF0',
    fontWeight: '600',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#242629',
    marginBottom: 20,
  },
  copyright: {
    color: '#72757e',
    fontSize: 12,
  },
});