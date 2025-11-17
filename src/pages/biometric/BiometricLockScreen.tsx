import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authenticateUser } from '../../utils/biometricAuth';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const BiometricLockScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    checkBiometric();
  }, []);

  const checkBiometric = async () => {
    const token = await AsyncStorage.getItem('accessToken');
    const useBiometric = await AsyncStorage.getItem('useBiometric');

    if (!token) {
      navigation.replace('Login');
      return;
    }

    if (useBiometric !== 'true') {
      navigation.replace('Home');
      return;
    }

    const success = await authenticateUser();

    if (success) {
      navigation.replace('Home');
    } else {
      Alert.alert(
        'Authentication Failed',
        'Fingerprint / Face Unlock failed. Try again.',
      );
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
      }}
    >
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Unlock App</Text>

      <TouchableOpacity
        onPress={checkBiometric}
        style={{ padding: 15, backgroundColor: '#000', borderRadius: 10 }}
      >
        <Text style={{ color: 'white' }}>Use Fingerprint / Face ID</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BiometricLockScreen;
