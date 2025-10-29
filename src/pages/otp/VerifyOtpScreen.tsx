import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

type VerifyOtpScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'VerifyOtp'>;
type VerifyOtpScreenRouteProp = RouteProp<RootStackParamList, 'VerifyOtp'>;

const VerifyOtpScreen = () => {
  const navigation = useNavigation<VerifyOtpScreenNavigationProp>();
  const route = useRoute<VerifyOtpScreenRouteProp>();
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([null, null, null, null]);

  const handleOtpChange = (value: string, index: number) => {
    // Only allow single digit
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    // Handle backspace
    if (key === 'Backspace') {
      if (otp[index]) {
        // If current box has a digit, clear it
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      } else if (index > 0) {
        // If current box is empty, move to previous box and clear it
        inputRefs.current[index - 1]?.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
      }
    }
  };

  const handleVerify = () => {
    const otpString = otp.join('');
    if (otpString.length !== 4) {
      return Alert.alert('Error', 'Please enter a valid 4-digit OTP');
    }
    navigation.replace('Home');
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 27 }}>
        <Image source={require('../../assets/images/back.png')} style={{ width: 16, height: 16, resizeMode: 'contain', marginBottom: 27 }} />
      </TouchableOpacity>

      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 31 }}>Verify OTP</Text>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={{ fontSize: 16, color: '#000000' }}>We will send you a confirmation code in </Text>
          <Text style={{ fontSize: 16, color: '#000000' }}>{route.params.countryCode} {route.params.phoneNumber}</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={require('../../assets/images/pen.png')} style={{ width: 14, height: 14, resizeMode: 'contain', marginRight: 5 }} />
          <TouchableOpacity><Text style={{ fontSize: 16, color: '#2B56A6', fontWeight: 'bold' }} onPress={() => navigation.goBack()}>Edit</Text></TouchableOpacity>
        </View>
      </View>

      {/* OTP Input Boxes */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        paddingHorizontal: 10
      }}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            style={{
              width: 52,
              height: 52,
              borderWidth: 1,
              borderColor: digit ? '#009DA5' : 'gray',
              borderRadius: 10,
              textAlign: 'center',
              fontSize: 18,
              fontWeight: 'bold',
              backgroundColor: digit ? '#F0F9FA' : 'white',
              marginTop: 36,
            }}
            value={digit}
            onChangeText={(value) => handleOtpChange(value, index)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
            keyboardType="number-pad"
            maxLength={1}
            autoFocus={index === 0}
          />
        ))}
      </View>

      <Text style={{ fontSize: 18, color: '#8E8E8E', marginTop: 26 }}>Did’t receive OTP? Resend in 27sec</Text>

      <TouchableOpacity
        style={{
          height: 50,
          backgroundColor: '#009DA5',
          borderRadius: 10,
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          marginTop: 33,
        }}
        onPress={handleVerify}
      >
        <Text
          style={{
            color: 'white',
            fontSize: 20,
            fontWeight: 'bold',
          }}
        >
          Save
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default VerifyOtpScreen;
