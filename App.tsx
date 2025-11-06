import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/pages/login/Login';
import VerifyOtpScreen from './src/pages/otp/VerifyOtpScreen';
import SignUpScreen from './src/pages/signup/SignUpScreen';
import { RootStackParamList } from './src/navigation/types';
import BottomTabs from './src/navigation/BottomTabs';
import { Settings } from 'react-native-fbsdk-next';
import FlashMessage from "react-native-flash-message";

Settings.initializeSDK();

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const isDarkMode = useColorScheme();

  return (
    <NavigationContainer>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="#009DA5"
      />

      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="VerifyOtp" component={VerifyOtpScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Home" component={BottomTabs} />
      </Stack.Navigator>
      <FlashMessage position="top" />
    </NavigationContainer>
  );
}
