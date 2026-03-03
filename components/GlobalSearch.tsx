
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  Platform,
  ScrollView,
} from "react-native";
import { MaterialIcons, Feather } from "@expo/vector-icons";

const SECONDARY_COLOR = "#7F5AF0";
const SEARCH_BG = "#7BB7FF";

const GlobalSearch: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { width } = useWindowDimensions();
  
  const isLargeScreen = width > 768;

  const categories = [
    "Construction & Repair",
    "Health & Wellness",
    "Education & Tutoring",
    "Transport & Logistics",
    "Events & Catering"
  ];

  return (
    <View style={styles.outerPadding}>
      <View style={[
        styles.mainWrapper, 
        { 
          flexDirection: isLargeScreen ? "row" : "column",
          borderRadius: isLargeScreen ? 50 : 20,
        }
      ]}>
        
        {/* Category Dropdown Section */}
        <View style={[styles.section, { flex: isLargeScreen ? 1 : 0 }]}>
          <TouchableOpacity 
            activeOpacity={0.9}
            style={styles.categoryButton}
            onPress={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Feather name="menu" size={18} color="white" />
            <Text style={styles.categoryBtnText}>ALL CATEGORIES</Text>
            <MaterialIcons 
              name={isDropdownOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"} 
              size={20} 
              color="white" 
            />
          </TouchableOpacity>

          {isDropdownOpen && (
            <View style={styles.dropdownList}>
              {categories.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.dropdownItem}
                  onPress={() => setIsDropdownOpen(false)}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Search Input Section */}
        <View style={[styles.section, styles.whiteInputWrap, { flex: isLargeScreen ? 2 : 0 }]}>
          <TextInput 
            placeholder="Electricien"
            placeholderTextColor="#777"
            style={styles.textInput}
          />
          <TouchableOpacity style={styles.searchIconBtn}>
            <Feather name="search" size={18} color="white" />
          </TouchableOpacity>
        </View>

        {/* Location Section */}
        <View style={[styles.section, styles.whiteInputWrap, { flex: isLargeScreen ? 1 : 0 }]}>
          <TextInput 
            placeholder="Location"
            placeholderTextColor="#777"
            style={styles.textInput}
          />
          <Feather name="map-pin" size={18} color={SECONDARY_COLOR} />
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerPadding: {
    paddingHorizontal: 20,
    paddingTop:60,
     paddingBottom:60,
    paddingVertical: 10, // Requirement: y = 10
    width: '100%',
  },
  mainWrapper: {
    backgroundColor: SEARCH_BG,
    padding: 8,
    gap: 8,
    width: '100%',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
      android: { elevation: 4 }
    })
  },
  section: {
    width: '100%',
    zIndex: 10,
  },
  categoryButton: {
    backgroundColor: SECONDARY_COLOR,
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 24,
    paddingHorizontal: 15,
    paddingVertical: 10, // Requirement: y = 10
    gap: 10,
  },
  categoryBtnText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    flex: 1,
  },
  whiteInputWrap: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 24,
    paddingHorizontal: 15,
    paddingVertical: 10, // Requirement: y = 10
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    paddingHorizontal: 8,
  },
  searchIconBtn: {
    backgroundColor: SECONDARY_COLOR,
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownList: {
    position: 'absolute',
    top: 55,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderRadius: 15,
    paddingVertical: 8,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  dropdownItem: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#444',
  }
});

export default GlobalSearch;