import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  useWindowDimensions,
  ScrollView,
  Platform,
} from "react-native";

const SECONDARY_COLOR = "#7F5AF0"; 
const CARD_BG = "#CDE3FF";       

const testimonials = [
  {
    id: 1,
    name: "NIYOMUFASHA Alice",
    email: "niyoalice@gmail.com",
    message: "From start to finish, the experience was smooth and professional. The results and exceeded expectations ",
    image: require("../assets/happyImage1.jpg") 
  },
  {
    id: 2,
    name: "Tyga Brown",
    email: "tygabrown780@gmail.com",
    message: "What impressed us most was how well they understood our goals. Every suggestion felt thoughtful and tailored, and the final outcome was exactly what we hoped for.",
    image: require("../assets/happyImage2.jpg")
  },
  {
    id: 3,
    name: "Chetan Nada",
    email: "chetan@example.com",
    message: "Deadlines were always met, communication was clear, and the quality of work was outstanding. We felt confident and supported throughout the entire process.",
    image: require("../assets/happyImage3.jpg")
  },
  {
    id: 4,
    name: "Jackson",
    email: "tij79907@gmail.com",
    message: "We came in with a simple idea and ended up with something even better than we imagined. The dedication and expertise really made the difference.",
    image: require("../assets/happyImage4.jpg") 
  },
  {
    id: 5,
    name: "John Doe",
    email: "johndoe@gmail.com",
    message: "The value delivered far surpassed the cost. High-quality work, excellent communication, and results we’re proud of.",
    image: require("../assets/happyImage5.jpg")
  },
  {
    id: 6,
    name: "Tuyikunde Jackson",
    email: "jackson74@gmail.com",
    message: "Everything was handled with care and precision, making the whole process incredibly easy for us. We’d happily work together again.",
    image: require("../assets/happyImage6.jpg")
  }
];

const TestimonialCard = () => {
  const [current, setCurrent] = useState(0);
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 768;

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [current]);

  const item = testimonials[current];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={[
          styles.gridWrapper, 
          { flexDirection: isLargeScreen ? 'row' : 'column', alignItems: 'center' }
        ]}>
          
          {/* Image Block: Matches card size on Large Screens */}
          <View style={[
            styles.imageBlock, 
            { height: isLargeScreen ? 450 : 300, width: isLargeScreen ? '50%' : '100%' }
          ]}>
            <Image 
              source={item.image} 
              style={styles.image} 
              resizeMode="cover" 
            />
          </View>

          {/* Text Card Block: Centered to the right of the image */}
          <View style={[
            styles.cardBlock, 
            isLargeScreen ? styles.desktopOverlap : styles.mobileStack,
            { height: isLargeScreen ? 450 : 'auto', width: isLargeScreen ? '50%' : '100%' }
          ]}>
            <View style={styles.innerBorderCard}>
              <Text style={styles.quoteIcon}>"</Text>
              
              <View style={styles.messageWrapper}>
                <Text style={styles.messageText}>{item.message}</Text>
              </View>

              <View style={styles.infoSection}>
                <Text style={styles.nameText}>{item.name}</Text>
                <Text style={styles.emailText}>{item.email}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Pagination */}
        <View style={styles.pagination}>
          {testimonials.map((t, index) => (
            <TouchableOpacity
              key={t.id}
              onPress={() => setCurrent(index)}
              style={[
                styles.dot,
                index === current ? styles.activeDot : styles.inactiveDot
              ]}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop:70,
     paddingBottom:70,
    backgroundColor: "#fff",
  },
  scrollContent: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10, // Requirement: y = 10
    paddingHorizontal: 20,
    flexGrow: 1,
  },
  gridWrapper: {
    width: "100%",
    maxWidth: 1000,
    position: 'relative',
  },
  imageBlock: {
    zIndex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  cardBlock: {
    backgroundColor: CARD_BG,
    padding: 24,
    justifyContent: "center",
    borderRadius: 20,
    zIndex: 10,
    // Elevation for Android / Shadow for iOS to make it "pop" over the image
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
      android: { elevation: 8 },
    }),
  },
  mobileStack: {
    marginTop: -40, // Small overlap on mobile
  },
  desktopOverlap: {
    marginLeft: -100, // Pulls the card significantly over the image center-right
  },
  innerBorderCard: {
    borderWidth: 1,
    borderColor: SECONDARY_COLOR,
    borderRadius: 16,
    padding: 20,
    paddingVertical: 10, // Requirement: y = 10
    flex: 1,
    justifyContent: "center",
  },
  quoteIcon: {
    fontSize: 50,
    color: SECONDARY_COLOR,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    position: 'absolute',
    top: 5,
    left: 10,
  },
  messageWrapper: {
    marginTop: 15,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    color: "#374151",
    fontWeight: "500",
  },
  infoSection: {
    alignItems: "flex-end",
    marginTop: 10,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    textTransform: "uppercase",
  },
  emailText: {
    fontSize: 12,
    color: "#6B7280",
  },
  pagination: {
    flexDirection: "row",
    marginTop: 30,
    gap: 10,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    width: 40,
    backgroundColor: SECONDARY_COLOR,
  },
  inactiveDot: {
    width: 12,
    backgroundColor: "#D1D5DB",
  },
});

export default TestimonialCard;