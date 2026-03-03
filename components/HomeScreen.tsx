


import Features from '@/components/Features';
import Footer from '@/components/Footer';
import GlobalSearch from '@/components/GlobalSearch';
import Hero from '@/components/Hero';
import { NavigationBar } from '@/components/NavigationBar';
import TestimonialCard from '@/components/SlideCards';
import { Statistic } from '@/components/Statistics';

import { ScrollView, StyleSheet, SafeAreaView } from 'react-native';


export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.wrapper}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <NavigationBar />
        <GlobalSearch />
        <Hero />
       
        <Statistic />
        <TestimonialCard />
        <Footer />
        
        {/* You can add more sections like Testimonials or Footer here */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
  },
});