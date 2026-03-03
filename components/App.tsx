import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationBar, RootStackParamList } from './NavigationBar';


import HomeScreen from './HomeScreen';
import AvailableServices from './AvailableServices';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <>
      
      <NavigationBar /> 
      
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, 
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AvailableServices" component={AvailableServices} />
        
      </Stack.Navigator>
    </>
  );
}