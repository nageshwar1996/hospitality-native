import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {
  LoginManager,
  AccessToken,
  GraphRequest,
  GraphRequestManager,
} from 'react-native-fbsdk-next';
import { axiosInstance } from '../../api/axiosInstance';
import { showMessage } from 'react-native-flash-message';
import { getHash } from 'react-native-otp-verify'; // ✅ imported for app hash generation
import AsyncStorage from '@react-native-async-storage/async-storage';

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

interface ValidationErrors {
  phone: string;
}

const LoginScreen = () => {
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({ phone: '' });
  const [touched, setTouched] = useState({ phone: false });
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [countryCode, setCountryCode] = useState('+91');
  const isDarkMode = useColorScheme() === 'dark';
  const [loading, setLoading] = useState(false);

  // Configure Google Sign-In
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '189812410117-j88qjt4ptj3nj5m7e0inrsr2s6u8mp7c.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  // ---------------- GOOGLE LOGIN ----------------
  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('User Info:', userInfo);
      // Extract the data
      const userData = {
        fname: userInfo?.data?.user?.givenName,
        lname: userInfo?.data?.user?.familyName,
        email: userInfo?.data?.user?.email,
        googleId: userInfo?.data?.user?.id,
        profileImage: userInfo?.data?.user?.photo,
      };

      console.log('>>>>>>>>>>userData', userData);

      try {
        const res = await axiosInstance.post('/auth/social-login', userData);
        await AsyncStorage.setItem('accessToken', res.data.data.accessToken); // ✅ Save token
        showMessage({
          message: res.data.message,
          type: 'success',
          icon: 'success',
          floating: true,
          style: { marginTop: 20 },
        });
        Alert.alert(
          'Enable Fingerprint Login?',
          'Do you want to use Fingerprint / Face ID next time you open the app?',
          [
            {
              text: 'No',
              style: 'cancel',
              onPress: async () => {
                await AsyncStorage.setItem('useBiometric', 'false');
                navigation.replace('Home');
              },
            },
            {
              text: 'Yes',
              onPress: async () => {
                await AsyncStorage.setItem('useBiometric', 'true');
                navigation.replace('Home');
              },
            },
          ],
        );

        console.log('Social login response: ', res.data);
      } catch (error: any) {
        console.error('Login error:', error?.response?.data || error);
        if (error?.response?.status === 500) {
          showMessage({
            message: 'Something went wrong',
            description: 'Unable to connect to server.',
            type: 'danger',
            floating: true,
            style: { marginTop: 20, backgroundColor: '#FF4444' },
          });
        } else {
          showMessage({
            message:
              error?.response?.data?.message ||
              'Failed to send OTP. Try again.',
            type: 'warning',
            floating: true,
            style: { marginTop: 20 },
          });
        }
      }
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert('Cancelled', 'Google Sign-In cancelled.');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('In Progress', 'Google Sign-In is already in progress.');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Google Play Services not available or outdated.');
      } else {
        Alert.alert('Error', `Google Sign-In error: ${error.message}`);
        console.error('Google Sign-In error:', error);
      }
    }
  };

  // ---------------- FACEBOOK LOGIN ----------------
  const fbSignIn = async () => {
    try {
      // 1️⃣ Ask user for permissions
      const result = await LoginManager.logInWithPermissions([
        'public_profile',
        'email',
      ]);

      if (result.isCancelled) {
        Alert.alert('Login Cancelled', 'Facebook login was cancelled.');
        return;
      }

      // 2️⃣ Get access token
      const data = await AccessToken.getCurrentAccessToken();
      if (!data) {
        Alert.alert('Login Error', 'Unable to get access token.');
        return;
      }

      console.log('✅ Facebook Token:', data.accessToken);

      // 3️⃣ Fetch user details via Graph API
      const infoRequest = new GraphRequest(
        '/me?fields=id,first_name,last_name,email,picture.type(large)',
        {},
        async (error: any, result: any) => {
          if (error) {
            console.log('❌ Error fetching data:', error);
            Alert.alert('Error', 'Failed to fetch Facebook user data.');
          } else {
            // Extract the data
            const userData = {
              fname: result.first_name,
              lname: result.last_name,
              email: result.email,
              facebookId: result.id,
              profileImage: result.picture?.data?.url,
            };

            console.log('>>>>>>>>>>userData', userData);

            try {
              const res = await axiosInstance.post(
                '/auth/social-login',
                userData,
              );
              await AsyncStorage.setItem(
                'accessToken',
                res.data.data.accessToken,
              ); // ✅ Save token
              showMessage({
                message: res.data.message,
                type: 'success',
                icon: 'success',
                floating: true,
                style: { marginTop: 20 },
              });
              navigation.replace('Home');
              console.log('Social login response: ', res.data);
            } catch (error: any) {
              console.error('Login error:', error?.response?.data || error);
              if (error?.response?.status === 500) {
                showMessage({
                  message: 'Something went wrong',
                  description: 'Unable to connect to server.',
                  type: 'danger',
                  floating: true,
                  style: { marginTop: 20, backgroundColor: '#FF4444' },
                });
              } else {
                showMessage({
                  message:
                    error?.response?.data?.message ||
                    'Failed to send OTP. Try again.',
                  type: 'warning',
                  floating: true,
                  style: { marginTop: 20 },
                });
              }
            }
          }
        },
      );

      // 4️⃣ Start the request
      new GraphRequestManager().addRequest(infoRequest).start();
    } catch (error: any) {
      console.error('❌ Facebook Login error:', error);
      Alert.alert('Error', `Facebook Login failed: ${error.message}`);
    }
  };

  // ---------------- PHONE VALIDATION ----------------
  const validatePhone = (phoneNumber: string): string => {
    if (!phoneNumber.trim()) return 'Phone number is required';
    const clean = phoneNumber.replace(/\D/g, '');
    if (countryCode === '+91' && clean.length !== 10)
      return 'Indian phone number must be 10 digits';
    return '';
  };

  useEffect(() => {
    if (touched.phone) {
      const error = validatePhone(phone);
      setErrors(prev => ({ ...prev, phone: error }));
    }
  }, [phone, countryCode, touched.phone]);

  const handlePhoneChange = (text: string) => {
    setPhone(text);
    if (!touched.phone) setTouched({ phone: true });
  };

  const handlePhoneBlur = () => {
    setTouched({ phone: true });
    setErrors({ phone: validatePhone(phone) });
  };

  // ---------------- SEND OTP (MAIN FUNCTION) ----------------
  const handleContinue = async () => {
    setTouched({ phone: true });
    const phoneError = validatePhone(phone);
    setErrors({ phone: phoneError });
    if (phoneError) return;

    try {
      setLoading(true);
      console.log('📡 Sending OTP to:', phone, countryCode);

      let appHash = '';
      if (Platform.OS === 'android') {
        try {
          const hashArr = await getHash();
          appHash = hashArr?.[0] || '';
          console.log('📱 App Hash:', appHash);
        } catch (hashErr) {
          console.log('⚠️ Unable to get app hash:', hashErr);
        }
      }

      const res = await axiosInstance.post('/auth/login-with-phone', {
        countryCode,
        phone,
        appHash, // ✅ Send hash to backend
      });

      console.log('Response:', res.data);

      if (res.data.success) {
        showMessage({
          message: res.data.message || 'OTP sent successfully',
          description: `Your test OTP: ${res.data.data?.otp}`,
          type: 'success',
          icon: 'success',
          floating: true,
          style: {
            marginTop: 20,
            borderRadius: 10,
            marginHorizontal: 10,
            backgroundColor: '#009DA5',
          },
        });

        navigation.navigate('VerifyOtp', {
          phoneNumber: phone,
          countryCode,
        });
      }
    } catch (error: any) {
      console.error('Login error:', error?.response?.data || error);
      if (error?.response?.status === 500) {
        showMessage({
          message: 'Something went wrong',
          description: 'Unable to connect to server.',
          type: 'danger',
          floating: true,
          style: { marginTop: 20, backgroundColor: '#FF4444' },
        });
      } else {
        showMessage({
          message:
            error?.response?.data?.message || 'Failed to send OTP. Try again.',
          type: 'warning',
          floating: true,
          style: { marginTop: 20 },
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = !errors.phone && phone.trim().length > 0;

  // ---------------- UI ----------------
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: isDarkMode ? '#000' : '#fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../../assets/images/login-bg.png')}
          style={{
            width: 350,
            height: 289,
            marginBottom: 30,
            resizeMode: 'contain',
          }}
        />

        <Text
          style={{
            fontSize: 32,
            fontWeight: 'bold',
            marginBottom: 45,
            color: '#3E3E3E',
          }}
        >
          Login
        </Text>

        {/* Phone Input */}
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            borderWidth: 1,
            borderColor: errors.phone && touched.phone ? '#FF4444' : 'gray',
            borderRadius: 10,
            marginBottom: errors.phone ? 5 : 20,
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              width: 100,
              justifyContent: 'center',
              borderRightWidth: 1,
              borderRightColor: 'gray',
              backgroundColor: isDarkMode ? '#222' : '#f0f0f0',
            }}
          >
            <Picker
              selectedValue={countryCode}
              onValueChange={val => setCountryCode(val)}
              style={{ height: 50, color: isDarkMode ? 'white' : 'black' }}
            >
              <Picker.Item label="+1" value="+1" />
              <Picker.Item label="+91" value="+91" />
              <Picker.Item label="+44" value="+44" />
              <Picker.Item label="+61" value="+61" />
            </Picker>
          </View>

          <TextInput
            style={{
              flex: 1,
              height: 50,
              paddingHorizontal: 15,
              color: isDarkMode ? 'white' : 'black',
            }}
            placeholder="Enter your phone number"
            placeholderTextColor="gray"
            value={phone}
            onChangeText={handlePhoneChange}
            onBlur={handlePhoneBlur}
            keyboardType="phone-pad"
            maxLength={15}
          />
        </View>

        {errors.phone && touched.phone && (
          <Text
            style={{ color: '#FF4444', marginBottom: 15, marginRight: 100 }}
          >
            {errors.phone}
          </Text>
        )}

        {/* Continue Button */}
        <TouchableOpacity
          style={{
            height: 50,
            backgroundColor: isFormValid ? '#009DA5' : '#CCC',
            borderRadius: 10,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            opacity: isFormValid ? 1 : 0.6,
          }}
          onPress={handleContinue}
          disabled={!isFormValid || loading}
        >
          <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
            {loading ? 'Sending OTP...' : 'Continue'}
          </Text>
        </TouchableOpacity>

        {/* Signup & Social */}
        <View style={{ marginTop: 30, width: '100%', alignItems: 'center' }}>
          <Text style={{ fontSize: 16, color: '#3E3E3E', marginBottom: 10 }}>
            New to Zydus App?{' '}
            <Text
              style={{ color: '#800080', fontWeight: 'bold' }}
              onPress={() => navigation.navigate('SignUp')}
            >
              Sign up now
            </Text>
          </Text>

          <Text style={{ fontSize: 14, color: 'gray', marginBottom: 15 }}>
            Or Sign up with
          </Text>

          <View
            style={{ flexDirection: 'row', justifyContent: 'center', gap: 20 }}
          >
            <TouchableOpacity onPress={signIn}>
              <Image
                source={require('../../assets/images/google-icon.png')}
                style={{ width: 50, height: 50 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={fbSignIn}>
              <Image
                source={require('../../assets/images/facebook-icon.png')}
                style={{ width: 50, height: 50 }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
