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
  GoogleSigninButton,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
import { axiosInstance } from '../../api/axiosInstance';
import { showMessage } from "react-native-flash-message";
import axios from 'axios';


type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

// Validation interface
interface ValidationErrors {
  phone: string;
}

const LoginScreen = () => {
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({ phone: '' });
  const [touched, setTouched] = useState({ phone: false });
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [countryCode, setCountryCode] = useState('+91'); // default value
  const isDarkMode = useColorScheme() === 'dark';
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '189812410117-j88qjt4ptj3nj5m7e0inrsr2s6u8mp7c.apps.googleusercontent.com', // client ID of type WEB for your server (or Android if you don't have a backend server),
      offlineAccess: true, // if you want to access Google API on behalf of the user FROM YOUR SERVER
    });
  }, []);

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('User Info:', userInfo);
      // TODO: Handle successful Google login, e.g., send userInfo to your backend
      Alert.alert('Success', `Logged in as ${userInfo?.data?.user?.name}`);
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
        Alert.alert('Cancelled', 'Google Sign-In cancelled.');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
        Alert.alert('In Progress', 'Google Sign-In is already in progress.');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
        Alert.alert('Error', 'Google Play Services not available or outdated.');
      } else {
        // some other error happened
        Alert.alert('Error', `Google Sign-In error: ${error.message}`);
        console.error('Google Sign-In error:', error);
      }
    }
  };

  const fetchFacebookUser = async (accessToken: any) => {
    const response = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email&access_token=${accessToken}`
    );
    const data = await response.json();
    console.log(data);
    return data;
  };


  const fbSignIn = async () => {
    try {
      const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);

      if (result.isCancelled) {
        Alert.alert('Login Cancelled', 'Facebook login was cancelled.');
        return;
      }

      const data = await AccessToken.getCurrentAccessToken();
      if (!data) {
        Alert.alert('Login Error', 'Something went wrong obtaining access token.');
        return;
      }

      console.log('Facebook User Info:', data);
      fetchFacebookUser(data.accessToken);
      Alert.alert('Success', 'Logged in with Facebook!');
      // TODO: Handle successful Facebook login, e.g., send data.accessToken to your backend
    } catch (error: any) {
      console.error('Facebook Login error:', error);
      Alert.alert('Error', `Facebook Login failed: ${error.message}`);
    }
  };

  // Phone number validation function
  const validatePhone = (phoneNumber: string): string => {
    if (!phoneNumber.trim()) {
      return 'Phone number is required';
    }

    // Remove any non-digit characters for validation
    const cleanPhone = phoneNumber.replace(/\D/g, '');

    // Different validation rules based on country code
    switch (countryCode) {
      case '+1': // US/Canada
        if (cleanPhone.length !== 10) {
          return 'US/Canada phone number must be 10 digits';
        }
        break;
      case '+91': // India
        if (cleanPhone.length !== 10) {
          return 'Indian phone number must be 10 digits';
        }
        break;
      case '+44': // UK
        if (cleanPhone.length < 10 || cleanPhone.length > 11) {
          return 'UK phone number must be 10-11 digits';
        }
        break;
      case '+61': // Australia
        if (cleanPhone.length !== 9) {
          return 'Australian phone number must be 9 digits';
        }
        break;
      default:
        if (cleanPhone.length < 7 || cleanPhone.length > 15) {
          return 'Phone number must be 7-15 digits';
        }
    }

    return '';
  };

  // Real-time validation
  useEffect(() => {
    if (touched.phone) {
      const error = validatePhone(phone);
      setErrors(prev => ({ ...prev, phone: error }));
    }
  }, [phone, countryCode, touched.phone]);

  const handlePhoneChange = (text: string) => {
    setPhone(text);
    if (!touched.phone) {
      setTouched(prev => ({ ...prev, phone: true }));
    }
  };

  const handlePhoneBlur = () => {
    setTouched(prev => ({ ...prev, phone: true }));
    const error = validatePhone(phone);
    setErrors(prev => ({ ...prev, phone: error }));
  };

  const handleContinue = async () => {
    // Mark all fields as touched to show validation errors
    setTouched({ phone: true });

    // Validate all fields
    const phoneError = validatePhone(phone);
    setErrors({ phone: phoneError });

    // Check if form is valid
    if (phoneError) {
      return; // Don't proceed if there are validation errors
    }

    console.log('Phone:', phone);
    console.log('Country Code:', countryCode);

    try {
      setLoading(true);
      const res = await axios.post("https://207887e040bc.ngrok-free.app/api/v1/auth/login-with-phone", {
        countryCode,
        phone,
      });
      console.log("📡 Sending to:", "https://207887e040bc.ngrok-free.app/api/v1/auth/login-with-phone");

      console.log("Response:", res);
    
      if (res.data.success) {
        // Alert.alert("Success", res.data.message || "OTP sent successfully");
        showMessage({
          message: res.data.message || "OTP sent successfully",
          description: "Please check your phone for the verification code.",
          type: "success",
          icon: "success",
          floating: true,
          style: {
            marginTop: 20,
            borderRadius: 10,
            marginHorizontal: 10,
            backgroundColor: "#009DA5",
          },
        });

        navigation.navigate("VerifyOtp", { phoneNumber: phone, countryCode });
      }
    } catch (error) {
      console.log("Login error:", error);
      showMessage({
        message: "Something went wrong",
        description: "Unable to connect to server.",
        type: "danger",
        icon: "danger",
        floating: true,
        style: {
          marginTop: 20,
          borderRadius: 10,
          marginHorizontal: 10,
          backgroundColor: "#FF4444",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  // Check if form is valid
  const isFormValid = !errors.phone && phone.trim().length > 0;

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
        {/* Image at top */}
        <Image
          source={require('../../assets/images/login-bg.png')}
          style={{
            width: 350,
            height: 289,
            marginBottom: 30,
            resizeMode: 'contain',
          }}
        />

        {/* Login text */}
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

        {/* Phone input row */}
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            borderWidth: 1,
            borderColor: errors.phone && touched.phone ? '#FF4444' : 'gray',
            borderRadius: 10,
            marginBottom: errors.phone && touched.phone ? 5 : 20,
            overflow: 'hidden', // ensures Picker doesn't overflow border radius
          }}
        >
          {/* Country Code Picker */}
          <View
            style={{
              width: 100, // small width for country code
              justifyContent: 'center',
              borderRightWidth: 1,
              borderRightColor: 'gray',
              backgroundColor: isDarkMode ? '#222' : '#f0f0f0',
            }}
          >
            <Picker
              selectedValue={countryCode}
              onValueChange={itemValue => setCountryCode(itemValue)}
              style={{ height: 50, color: isDarkMode ? 'white' : 'black' }}
              itemStyle={{ fontSize: 16 }}
            >
              <Picker.Item label="+1" value="+1" />
              <Picker.Item label="+91" value="+91" />
              <Picker.Item label="+44" value="+44" />
              <Picker.Item label="+61" value="+61" />
            </Picker>
          </View>

          {/* Phone Number Input */}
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
            maxLength={15} // Prevent extremely long input
          />
        </View>

        {/* Error message */}
        {errors.phone && touched.phone && (
          <Text
            style={{
              color: '#FF4444',
              fontSize: 14,
              marginBottom: 15,
              marginLeft: 5,
              alignSelf: 'flex-start',
            }}
          >
            {errors.phone}
          </Text>
        )}

        {/* Login button */}
        <TouchableOpacity
          style={{
            height: 50,
            backgroundColor: isFormValid ? '#009DA5' : '#CCCCCC',
            borderRadius: 10,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            opacity: isFormValid ? 1 : 0.6,
          }}
          onPress={handleContinue}
          disabled={!isFormValid}
        >
          <Text
            style={{
              color: 'white',
              fontSize: 18,
              fontWeight: 'bold',
            }}
          >
            {loading ? "Sending OTP..." : "Continue"}
          </Text>
        </TouchableOpacity>

        {/* Bottom Sign up / Social login section */}
        <View
          style={{
            marginTop: 30,
            width: '100%',
            alignItems: 'center',
          }}
        >
          {/* Sign up text */}
          <Text style={{ fontSize: 16, color: '#3E3E3E', marginBottom: 10 }}>
            New to Zydus App?{' '}
            <Text
              style={{ color: '#800080', fontWeight: 'bold' }}
              onPress={() => navigation.navigate('SignUp')}
            >
              Sign up now
            </Text>
          </Text>

          {/* Or sign up in with */}
          <Text style={{ fontSize: 14, color: 'gray', marginBottom: 15 }}>
            Or Sign up with
          </Text>

          {/* Social icons row */}
          <View
            style={{ flexDirection: 'row', justifyContent: 'center', gap: 20 }}
          >
            <TouchableOpacity onPress={signIn}>
              <Image
                source={require('../../assets/images/google-icon.png')}
                style={{ width: 50, height: 50, resizeMode: 'contain' }}
              />
            </TouchableOpacity>


            <TouchableOpacity onPress={fbSignIn}>
              <Image
                source={require('../../assets/images/facebook-icon.png')}
                style={{ width: 50, height: 50, resizeMode: 'contain' }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
