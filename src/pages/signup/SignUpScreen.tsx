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
} from 'react-native';
import { useColorScheme } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

type SignUpScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SignUp'
>;

export default function SignUpScreen() {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<SignUpScreenNavigationProp>();
  const [showPassword, setShowPassword] = useState(false);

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
            style={{
              width: 16,
              height: 16,
              resizeMode: 'contain',
            }}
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
            marginBottom: 48,
            color: '#3E3E3E',
            textAlign: 'center',
          }}
        >
          Sign Up
        </Text>

        {/* Form inputs */}
        <TextInput
          placeholder="Enter your first name"
          style={{
            borderWidth: 1,
            borderColor: '#000000',
            color: isDarkMode ? 'white' : 'black',
            borderRadius: 10,
            paddingHorizontal: 15,
            height: 50,
            marginBottom: 13,
            fontSize: 15,
          }}
          placeholderTextColor={isDarkMode ? '#999' : '#666'}
        />

        <TextInput
          placeholder="Enter your last name"
          style={{
            borderWidth: 1,
            borderColor: '#000000',
            color: isDarkMode ? 'white' : 'black',
            borderRadius: 10,
            paddingHorizontal: 15,
            height: 50,
            marginBottom: 13,
            fontSize: 15,
          }}
          placeholderTextColor={isDarkMode ? '#999' : '#666'}
        />

        <TextInput
          placeholder="Enter your email"
          style={{
            borderWidth: 1,
            borderColor: '#000000',
            color: isDarkMode ? 'white' : 'black',
            borderRadius: 10,
            paddingHorizontal: 15,
            height: 50,
            marginBottom: 13,
            fontSize: 15,
          }}
          placeholderTextColor={isDarkMode ? '#999' : '#666'}
        />

        <View style={{ position: 'relative' }}>
          <TextInput
            placeholder="Enter your password"
            style={{
              borderWidth: 1,
              borderColor: '#000000',
              color: isDarkMode ? 'white' : 'black',
              borderRadius: 10,
              paddingHorizontal: 15,
              paddingRight: 50,
              height: 50,
              marginBottom: 13,
              fontSize: 15,
            }}
            placeholderTextColor={isDarkMode ? '#999' : '#666'}
            secureTextEntry={!showPassword}
            keyboardType="default"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={{ position: 'absolute', right: 15, top: 15 }}
          >
            <Text
              style={{ fontSize: 18, color: isDarkMode ? 'white' : 'black' }}
            >
               {showPassword ? '👁️' : '👁️‍🗨️'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Login button */}
        <TouchableOpacity
          style={{
            height: 50,
            backgroundColor: '#009DA5',
            borderRadius: 10,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            opacity: 1,
            marginTop: 53,
          }}
          onPress={() => navigation.navigate('Home')}
        >
          <Text
            style={{
              color: 'white',
              fontSize: 18,
              fontWeight: 'bold',
            }}
          >
            Sign Up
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
          {/* Or sign up in with */}
          <Text style={{ fontSize: 14, color: 'gray', marginBottom: 15 }}>
            Or Sign up with
          </Text>

          {/* Social icons row */}
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 20 }}>
            <TouchableOpacity>
              <Image
                source={require('../../assets/images/google-icon.png')}
                style={{ width: 50, height: 50, resizeMode: 'contain' }}
              />
            </TouchableOpacity>

            <TouchableOpacity>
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
