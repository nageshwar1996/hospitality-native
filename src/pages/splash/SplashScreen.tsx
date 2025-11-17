import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types'; // ✅ Adjust path if needed

// 👇 Type for navigation prop
type SplashScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem('accessToken');
      const useBiometric = await AsyncStorage.getItem('useBiometric');

      if (!token) {
        navigation.replace('Login');
        return;
      }

      if (useBiometric === 'true') {
        navigation.replace('BiometricLock');
      } else {
        navigation.replace('Home');
      }
    };

    setTimeout(checkLogin, 1200);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
      }}
    >
      <ActivityIndicator size="large" color="#009DA5" />
    </View>
  );
};

export default SplashScreen;
