import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
  ScrollView,
  Platform,
} from 'react-native';

const SECONDARY_COLOR = "#7F5AF0"; 
const UNIVERSAL_COLOR = "#FFFFFF";

const Hero: React.FC = () => {
  const { width } = useWindowDimensions();
  
  // Responsive breakpoints
  const isTablet = width > 768;
  const isSmallPhone = width < 380;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={[
          styles.mainContainer, 
          { flexDirection: isTablet ? 'row' : 'column' }
        ]}>
          
          {/* Content Section */}
          <View style={[styles.contentWrapper, isTablet && { alignItems: 'flex-start' }]}>
            <View style={[styles.heroCard, isSmallPhone && { paddingHorizontal: 15 }]}>
              <Text style={[styles.subText, isSmallPhone && { fontSize: 20 }]}>
                We are community
              </Text>
              <Text style={[styles.titleText, isSmallPhone && { fontSize: 26 }]}>
                Services
              </Text>
              <Text style={styles.bodyText}>
                Here we are helping you in different services and give you those
                services on time you want
              </Text>
              <TouchableOpacity style={styles.button} activeOpacity={0.7}>
                <Text style={styles.buttonText}>Book Service</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Image Composition Section */}
          <View style={styles.imageSection}>
            <View style={styles.compositionContainer}>
              
              {/* Plumber - Left */}
              <View style={[styles.absoluteWrap, { top: "23%", left: "2%", width: "28%" }]}>
                <Image 
                  source={require('../assets/happyImage1.jpg')} 
                  style={styles.roundImg} 
                />
              </View>

              {/* Constructor - Top Center */}
              <View style={[styles.absoluteWrap, { 
                top: "5%", 
                left: "50%", 
                width: "23%",
                marginLeft: "-11.5%" // Half of width to perfectly center
              }]}>
                <Image 
                  source={require('../assets/happyImage2.jpg')} 
                  style={styles.roundImg} 
                />
              </View>

              {/* Developer - Right */}
              <View style={[styles.absoluteWrap, { top: "30%", right: "10%", width: "25%" }]}>
                <Image 
                  source={require('../assets/happyImage3.jpg')} 
                  style={styles.roundImg} 
                />
              </View>

              {/* Painter - Bottom Center */}
              <View style={[styles.absoluteWrap, { 
                bottom: "5%", 
                left: "50%", 
                width: "42%",
                marginLeft: "-21%" // Half of width to perfectly center
              }]}>
                <Image 
                  source={require('../assets/happyImage4.jpg')} 
                  style={styles.roundImg} 
                />
              </View>

            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
     
    backgroundColor: '#fff',
  },
  scrollView: {
    paddingVertical: 10, // Requirement: y = 10
    flexGrow: 1,
  },
  mainContainer: {
    width: '100%',
    paddingHorizontal: 15,
    flex: 1,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    padding: 15,
    // Adds spacing between text and images on mobile
    marginBottom: Platform.OS === 'ios' || Platform.OS === 'android' ? 20 : 0,
  },
  heroCard: {
    borderWidth: 1,
    borderColor: SECONDARY_COLOR,
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 10, // Requirement: y = 10
    maxWidth: 550,
    width: '100%',
  },
  subText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  titleText: {
    fontSize: 32,
    color: SECONDARY_COLOR,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  bodyText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  button: {
    backgroundColor: SECONDARY_COLOR,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 15,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: UNIVERSAL_COLOR,
    fontWeight: '700',
    fontSize: 16,
  },
  imageSection: {
    flex: 1,
    minHeight: 400,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compositionContainer: {
    width: '90%',
    maxWidth: 450,
    aspectRatio: 1,
    position: 'relative',
  },
  absoluteWrap: {
    position: 'absolute',
    aspectRatio: 1,
    // Shadow for depth
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  roundImg: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    borderWidth: 3,
    borderColor: '#fff',
  },
});

export default Hero;