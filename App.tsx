import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/pages/login/Login';
import VerifyOtpScreen from './src/pages/otp/VerifyOtpScreen';
import SignUpScreen from './src/pages/signup/SignUpScreen';
import { RootStackParamList } from './src/navigation/types';
import BottomTabs from './src/navigation/BottomTabs';
import { Settings } from 'react-native-fbsdk-next';
import FlashMessage from 'react-native-flash-message';
import SplashScreen from './src/pages/splash/SplashScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import ColoredStatusBar from './src/components/ColoredStatusBar';
import BiometricLockScreen from './src/pages/biometric/BiometricLockScreen';

Settings.initializeSDK();

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const isDarkMode = useColorScheme();

  useEffect(() => {
    AsyncStorage.getAllKeys().then(async keys => {
      const items = await AsyncStorage.multiGet(keys);
      console.log('🔍 AsyncStorage contents:', items);
    });
  }, []);

  return (
    <NavigationContainer>
      <StatusBar
        barStyle={isDarkMode === 'light' ? 'dark-content' : 'light-content'}
        backgroundColor="#009DA5"
      />
      {/* <ColoredStatusBar
        backgroundColor="#009DA5"
        barStyle={isDarkMode === 'light' ? 'dark-content' : 'light-content'}
      /> */}

      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="BiometricLock" component={BiometricLockScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="VerifyOtp" component={VerifyOtpScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Home" component={BottomTabs} />
      </Stack.Navigator>
      <FlashMessage position="top" />
    </NavigationContainer>
  );
}
