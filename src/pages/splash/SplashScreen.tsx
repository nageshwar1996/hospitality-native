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
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('accessToken');
        if (token) {
          // ✅ Token found → redirect to Home
          navigation.replace('Home');
        } else {
          // 🚫 No token → redirect to Login
          navigation.replace('Login');
        }
      } catch (error) {
        console.error('Error checking token:', error);
        navigation.replace('Login');
      }
    };

    checkToken();
  }, [navigation]);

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
