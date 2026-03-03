import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Modal, SafeAreaView, useWindowDimensions, Platform } from "react-native";
import { Feather } from "@expo/vector-icons"; 
import { useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";


export type RootStackParamList = {
  Home: undefined;
  AvailableServices: undefined;
  WorkGallery: undefined;
  ContactUs: undefined;
  Login: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;
const SECONDARY_COLOR = "#7F5AF0";

export const NavigationBar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const { width } = useWindowDimensions();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const isLargeScreen = width > 768;

  const NavItem = ({ title, target }: { title: string; target: keyof RootStackParamList }) => {
    const active = route.name === target;
    return (
      <TouchableOpacity 
        onPress={() => { setOpenMenu(false); navigation.navigate(target); }}
        style={[isLargeScreen ? styles.desktopNavItem : styles.navItem, active && isLargeScreen && styles.activeIndicator]}
      >
        <Text style={[isLargeScreen ? styles.desktopNavText : styles.navText, active && { color: SECONDARY_COLOR }]}>
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Image source={require("../assets/images/Logo.png")} style={styles.logo} resizeMode="contain" />
        </TouchableOpacity>

        {isLargeScreen ? (
          <View style={styles.desktopMenuContainer}>
            <NavItem title="Services" target="AvailableServices" />
            <NavItem title="Work Gallery" target="WorkGallery" />
            <NavItem title="Contact Us" target="ContactUs" />
            <TouchableOpacity style={styles.desktopLoginBtn} onPress={() => navigation.navigate("Login")}>
              <Text style={styles.desktopLoginText}>Login</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={() => setOpenMenu(true)}>
            <Feather name="menu" size={32} color={SECONDARY_COLOR} />
          </TouchableOpacity>
        )}
      </View>

      <Modal visible={openMenu && !isLargeScreen} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setOpenMenu(false)}>
          <View style={styles.menuContent}>
            <TouchableOpacity onPress={() => setOpenMenu(false)} style={styles.closeButton}><Text style={styles.closeText}>✕</Text></TouchableOpacity>
            <View style={styles.navLinks}>
              <NavItem title="Services" target="AvailableServices" />
              <NavItem title="Work Gallery" target="WorkGallery" />
              <NavItem title="Contact Us" target="ContactUs" />
              <TouchableOpacity style={styles.loginButton} onPress={() => { setOpenMenu(false); navigation.navigate("Login"); }}>
                <Text style={styles.loginButtonText}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { backgroundColor: "#fff", paddingTop: Platform.OS === 'android' ? 30 : 0 },
  headerContainer: { width: "100%", flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  logo: { width: 120, height: 40 },
  desktopMenuContainer: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  desktopNavItem: { paddingHorizontal: 10 },
  activeIndicator: { borderBottomWidth: 2, borderBottomColor: SECONDARY_COLOR, paddingBottom: 5 },
  desktopNavText: { fontSize: 16, fontWeight: "700", color: "#000" },
  desktopLoginBtn: { borderWidth: 1, borderColor: SECONDARY_COLOR, paddingVertical: 8, paddingHorizontal: 20, borderRadius: 12 },
  desktopLoginText: { color: SECONDARY_COLOR, fontWeight: "bold" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-start", alignItems: "flex-end" },
  menuContent: { width: "70%", backgroundColor: "#fff", marginTop: 10, marginRight: 10, borderRadius: 20, padding: 20 },
  closeButton: { marginBottom: 15 },
  closeText: { fontSize: 24, fontWeight: "bold", color: SECONDARY_COLOR },
  navLinks: { gap: 15 },
  navItem: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f9f9f9' },
  navText: { fontSize: 18, fontWeight: "bold", color: "#000" },
  loginButton: { marginTop: 10, backgroundColor: SECONDARY_COLOR, borderRadius: 12, paddingVertical: 12, alignItems: "center" },
  loginButtonText: { color: "#fff", fontWeight: "bold" },
});