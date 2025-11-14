import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { showMessage } from 'react-native-flash-message';
import { axiosInstance } from '../../api/axiosInstance';
import {
  getHash,
  startOtpListener,
  removeListener,
} from 'react-native-otp-verify';
import AsyncStorage from '@react-native-async-storage/async-storage';

type VerifyOtpScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'VerifyOtp'
>;
type VerifyOtpScreenRouteProp = RouteProp<RootStackParamList, 'VerifyOtp'>;

const VerifyOtpScreen = () => {
  const navigation = useNavigation<VerifyOtpScreenNavigationProp>();
  const route = useRoute<VerifyOtpScreenRouteProp>();
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([null, null, null, null]);

  // 🕒 New state for timer
  const [timer, setTimer] = useState(10);
  const [isResendVisible, setIsResendVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'android') {
      initializeOtp();
    }

    // Start countdown timer
    startCountdown();

    return () => {
      removeListener();
    };
  }, []);

  // 🕒 Countdown logic
  const startCountdown = () => {
    setIsResendVisible(false);
    setTimer(10);

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsResendVisible(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const initializeOtp = async () => {
    try {
      const hash = await getHash();
      console.log('📱 App Hash in initializeOtp:', hash);

      startOtpListener((message: string) => {
        console.log('📩 OTP SMS Received:', message);

        const otpRegex = /\b\d{4,6}\b/;
        const foundOtp = message.match(otpRegex);

        if (foundOtp) {
          const otpDigits = foundOtp[0].split('');
          setOtp(otpDigits.slice(0, 4));
          showMessage({
            message: 'OTP Detected!',
            description: `Detected automatically: ${foundOtp[0]}`,
            type: 'success',
            icon: 'success',
            floating: true,
            style: { marginTop: 80 },
          });
        }

        removeListener();
      });
    } catch (error) {
      console.log('❌ OTP Listener Error:', error);
    }
  };

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace') {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
      }
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    console.log('>>>>>>>>otp', otpString);

    if (otpString.length !== 4) {
      return showMessage({
        message: 'Please enter a valid 4-digit OTP',
        description: 'Please try again.',
        type: 'warning',
        icon: 'warning',
        floating: true,
        style: { marginTop: 20 },
      });
    }

    try {
      setLoading(true);
      const res = await axiosInstance.post('/auth/verify-otp', {
        countryCode: route.params.countryCode,
        phone: route.params.phoneNumber,
        otp: otpString,
      });

      if (res.data.success) {
        await AsyncStorage.setItem('accessToken', res.data.data.accessToken); // ✅ Save token
        setLoading(false);
        showMessage({
          message: res.data.message,
          description: 'OTP verified successfully.',
          type: 'success',
          icon: 'success',
          floating: true,
          style: { marginTop: 20 },
        });
        navigation.replace('Home');
      }
    } catch (error: any) {
      console.log('Error', error);
      setLoading(false);
      if (error?.response?.status === 500) {
        showMessage({
          message: 'Something went wrong',
          description: 'Unable to connect to server.',
          type: 'danger',
          icon: 'danger',
          floating: true,
          style: {
            marginTop: 20,
            borderRadius: 10,
            marginHorizontal: 10,
            backgroundColor: '#FF4444',
          },
        });
      } else {
        showMessage({
          message: error?.response?.data?.message || 'OTP verification failed',
          type: 'warning',
          icon: 'warning',
          floating: true,
          style: {
            marginTop: 20,
            borderRadius: 10,
            marginHorizontal: 10,
          },
        });
      }
    }
  };

  // 🔁 Resend OTP logic
  const handleResend = async () => {
    try {
      const res = await axiosInstance.post('/auth/resend-otp', {
        countryCode: route.params.countryCode,
        phone: route.params.phoneNumber,
      });

      if (res.data.success) {
        showMessage({
          message: 'OTP resent successfully',
          description: `Your test OTP: ${res.data.data.otp}`,
          type: 'success',
          icon: 'success',
          floating: true,
          style: { marginTop: 20 },
        });
        startCountdown(); // restart timer
      }
    } catch (error: any) {
      console.log('Error: ', error);
      showMessage({
        message: error?.response?.data?.message || 'OTP resend failed',
        type: 'warning',
        icon: 'warning',
        floating: true,
        style: {
          marginTop: 20,
          borderRadius: 10,
          marginHorizontal: 10,
        },
      });
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ marginTop: 27 }}
      >
        <Image
          source={require('../../assets/images/back.png')}
          style={{
            width: 16,
            height: 16,
            resizeMode: 'contain',
            marginBottom: 27,
          }}
        />
      </TouchableOpacity>

      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 31 }}>
        Verify OTP
      </Text>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View>
          <Text style={{ fontSize: 16, color: '#000000' }}>
            We will send you a confirmation code in
          </Text>
          <Text style={{ fontSize: 16, color: '#000000' }}>
            {route.params.countryCode} {route.params.phoneNumber}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
            source={require('../../assets/images/pen.png')}
            style={{
              width: 14,
              height: 14,
              resizeMode: 'contain',
              marginRight: 5,
            }}
          />
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text
              style={{
                fontSize: 16,
                color: '#2B56A6',
                fontWeight: 'bold',
                textDecorationLine: 'underline',
              }}
            >
              Edit
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* OTP Input Boxes */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 20,
          paddingHorizontal: 10,
        }}
      >
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => {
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
            onChangeText={value => handleOtpChange(value, index)}
            onKeyPress={({ nativeEvent }) =>
              handleKeyPress(nativeEvent.key, index)
            }
            keyboardType="number-pad"
            maxLength={1}
            autoFocus={index === 0}
          />
        ))}
      </View>

      {/* 🕒 Countdown + Resend */}
      {!isResendVisible ? (
        <Text
          style={{
            fontSize: 16,
            color: '#8E8E8E',
            marginTop: 26,
          }}
        >
          Didn’t receive OTP? Resend in {timer}s
        </Text>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            marginTop: 26,
          }}
        >
          <Text style={{ fontSize: 16, color: '#8E8E8E' }}>
            Didn’t receive OTP?{' '}
          </Text>
          <TouchableOpacity onPress={handleResend}>
            <Text
              style={{
                fontSize: 16,
                color: '#2B56A6',
                fontWeight: 'bold',
                textDecorationLine: 'underline',
              }}
            >
              Resend OTP
            </Text>
          </TouchableOpacity>
        </View>
      )}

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
        <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
          {loading ? 'Verifying...' : 'Verify'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default VerifyOtpScreen;
