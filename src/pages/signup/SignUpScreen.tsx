import React, { useState } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useColorScheme } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { Formik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { axiosInstance } from '../../api/axiosInstance';
import { showMessage } from 'react-native-flash-message';
import { Picker } from '@react-native-picker/picker';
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
import AsyncStorage from '@react-native-async-storage/async-storage';

// ✅ Validation schema
const SignUpSchema = Yup.object().shape({
  fname: Yup.string()
    .min(2, 'Too short!')
    .required('First name is required'),
  lname: Yup.string()
    .min(2, 'Too short!')
    .required('Last name is required'),
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  phone: Yup.string()
    .matches(/^[0-9]{7,15}$/, 'Invalid phone number')
    .required('Phone number is required'),
});


type SignUpScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SignUp'
>;

export default function SignUpScreen() {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<SignUpScreenNavigationProp>();
  const [showPassword, setShowPassword] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');

  // ✅ Image picker function
  const handleImageUpload = () => {
    Alert.alert('Upload Profile Picture', 'Choose an option', [
      {
        text: 'Camera',
        onPress: () => {
          launchCamera({ mediaType: 'photo', quality: 0.8 }, response => {
            if (response.didCancel) return;
            if (response.errorMessage) {
              Alert.alert('Error', response.errorMessage);
            } else {
              const uri = response.assets?.[0]?.uri;
              if (uri) setProfileImage(uri);
            }
          });
        },
      },
      {
        text: 'Gallery',
        onPress: () => {
          launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, response => {
            if (response.didCancel) return;
            if (response.errorMessage) {
              Alert.alert('Error', response.errorMessage);
            } else {
              const uri = response.assets?.[0]?.uri;
              if (uri) setProfileImage(uri);
            }
          });
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  // ✅ API call
  const handleSignUp = async (values: any) => {
    if (!profileImage) {
      Alert.alert('Error', 'Please upload a profile photo.');
      return;
    }

    try {
      setLoading(true);

      // create form-data for sending image and fields
      const formData = new FormData();
      formData.append('fname', values.fname);
      formData.append('lname', values.lname);
      formData.append('email', values.email);
      formData.append('password', values.password);
      formData.append('countryCode', countryCode);
      formData.append('phone', values.phone);
      formData.append('profile_image', {
        uri: profileImage,
        type: 'image/jpeg',
        name: 'profile.jpg',
      } as any);

      const response = await axiosInstance.post('/auth/signup', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data?.success) {
        showMessage({
          message: 'Signup Successful',
          description: 'Your account has been created successfully.',
          type: 'success',
          floating: true,
          style: { marginTop: 20, backgroundColor: '#28A745' },
        });

        navigation.navigate('Login');
      }
    } catch (err: any) {
      console.log('Signup Error:', err.response?.data);

      const errorData = err.response?.data;

      if (errorData?.errors && Array.isArray(errorData.errors)) {
        // ✅ Combine validation errors into one message
        const formattedErrors = errorData.errors
          .map((e: any) => `• ${e.field}: ${e.message}`)
          .join('\n');

        showMessage({
          message: 'Validation Error',
          description: formattedErrors,
          type: 'warning',
          floating: true,
          style: { marginTop: 20 },
        });
      } else if (err.code === 'ERR_NETWORK') {
        // ✅ Network / server connection error
        showMessage({
          message: 'Network Error',
          description:
            'Unable to connect to the server. Please try again later.',
          type: 'danger',
          floating: true,
          style: { marginTop: 20, backgroundColor: '#FF4444' },
        });
      } else {
        // ✅ Unknown error
        showMessage({
          message: 'Something went wrong',
          description:
            errorData?.message ||
            'An unexpected error occurred. Please try again.',
          type: 'danger',
          floating: true,
          style: { marginTop: 20, backgroundColor: '#FF4444' },
        });
      }
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: isDarkMode ? '#000' : '#fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 20,
          marginTop: 27,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../../assets/images/back.png')}
            style={{ width: 16, height: 16, resizeMode: 'contain' }}
          />
        </TouchableOpacity>

        <View style={{ alignItems: 'center' }}>
          <Image
            source={require('../../assets/images/signup-bg.png')}
            style={{ width: 144, height: 144, resizeMode: 'contain' }}
          />
        </View>

        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            marginBottom: 20,
            color: '#3E3E3E',
            textAlign: 'center',
          }}
        >
          Sign Up
        </Text>

        <Formik
          initialValues={{
            fname: '',
            lname: '',
            email: '',
            password: '',
            phone: '',
          }}
          validationSchema={SignUpSchema}
          onSubmit={handleSignUp}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <>
              <TextInput
                placeholder="Enter your first name"
                style={{
                  borderWidth: 1,
                  borderColor: '#000',
                  color: isDarkMode ? 'white' : 'black',
                  borderRadius: 10,
                  paddingHorizontal: 15,
                  height: 50,
                  marginBottom: 5,
                }}
                placeholderTextColor={isDarkMode ? '#999' : '#666'}
                onChangeText={handleChange('fname')}
                onBlur={handleBlur('fname')}
                value={values.fname}
              />
              {touched.fname && errors.fname && (
                <Text style={{ color: 'red', marginBottom: 10 }}>
                  {errors.fname}
                </Text>
              )}

              <TextInput
                placeholder="Enter your last name"
                style={{
                  borderWidth: 1,
                  borderColor: '#000',
                  color: isDarkMode ? 'white' : 'black',
                  borderRadius: 10,
                  paddingHorizontal: 15,
                  height: 50,
                  marginBottom: 5,
                }}
                placeholderTextColor={isDarkMode ? '#999' : '#666'}
                onChangeText={handleChange('lname')}
                onBlur={handleBlur('lname')}
                value={values.lname}
              />
              {touched.lname && errors.lname && (
                <Text style={{ color: 'red', marginBottom: 10 }}>
                  {errors.lname}
                </Text>
              )}

              <TextInput
                placeholder="Enter your email"
                style={{
                  borderWidth: 1,
                  borderColor: '#000',
                  color: isDarkMode ? 'white' : 'black',
                  borderRadius: 10,
                  paddingHorizontal: 15,
                  height: 50,
                  marginBottom: 5,
                }}
                placeholderTextColor={isDarkMode ? '#999' : '#666'}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
              />
              {touched.email && errors.email && (
                <Text style={{ color: 'red', marginBottom: 10 }}>
                  {errors.email}
                </Text>
              )}

              <View style={{ position: 'relative' }}>
                <TextInput
                  placeholder="Enter your password"
                  style={{
                    borderWidth: 1,
                    borderColor: '#000',
                    color: isDarkMode ? 'white' : 'black',
                    borderRadius: 10,
                    paddingHorizontal: 15,
                    paddingRight: 50,
                    height: 50,
                    marginBottom: 5,
                  }}
                  placeholderTextColor={isDarkMode ? '#999' : '#666'}
                  secureTextEntry={!showPassword}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 15, top: 15 }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      color: isDarkMode ? 'white' : 'black',
                    }}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </Text>
                </TouchableOpacity>
              </View>
              {touched.password && errors.password && (
                <Text style={{ color: 'red', marginBottom: 10 }}>
                  {errors.password}
                </Text>
              )}

              {/* Phone Input */}
              <View
                style={{
                  flexDirection: 'row',
                  width: '100%',
                  borderWidth: 1,
                  borderColor:
                    errors.phone && touched.phone ? '#FF4444' : 'gray',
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
                    style={{
                      height: 50,
                      color: isDarkMode ? 'white' : 'black',
                    }}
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
                  placeholderTextColor={isDarkMode ? '#999' : '#666'}
                  onChangeText={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  value={values.phone}
                  keyboardType="phone-pad"
                  maxLength={15}
                />
              </View>
              {touched.phone && errors.phone && (
                <Text style={{ color: 'red', marginBottom: 10 }}>
                  {errors.phone}
                </Text>
              )}

              {/* Profile Image Section */}
              <View style={{ alignItems: 'center', marginVertical: 20 }}>
                <TouchableOpacity onPress={handleImageUpload}>
                  {profileImage ? (
                    <Image
                      source={{ uri: profileImage }}
                      style={{
                        width: 120,
                        height: 120,
                        borderRadius: 60,
                        borderWidth: 2,
                        borderColor: '#009DA5',
                      }}
                    />
                  ) : (
                    <View
                      style={{
                        width: 120,
                        height: 120,
                        borderRadius: 60,
                        borderWidth: 2,
                        borderColor: '#009DA5',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{ color: '#009DA5', fontSize: 14 }}>
                        Upload Photo
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                onPress={() => handleSubmit()}
                style={{
                  height: 50,
                  backgroundColor: '#009DA5',
                  borderRadius: 10,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 20,
                }}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 18,
                      fontWeight: 'bold',
                    }}
                  >
                    Sign Up
                  </Text>
                )}
              </TouchableOpacity>
            </>
          )}
        </Formik>

        {/* Social login section */}
        <View style={{ marginTop: 30, width: '100%', alignItems: 'center' }}>
          <Text style={{ fontSize: 14, color: 'gray', marginBottom: 15 }}>
            Or Sign up with
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 20,
            }}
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
}
