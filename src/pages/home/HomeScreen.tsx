import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';

export default function HomeScreen() {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: 20,
        marginTop: 27,
      }}
      keyboardShouldPersistTaps="handled"
    >
      {/* Welcome text and search icon */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#2A2A2A' }}>
            Welcome Bhargav
          </Text>
          <Image
            source={require('../../assets/images/wave.png')}
            style={{ width: 12, height: 12 }}
          />
        </View>
        <Image
          source={require('../../assets/images/search.png')}
          style={{ width: 16, height: 16 }}
        />
      </View>

      {/* Clinic Visit and Home Visit cards */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 25,
        }}
      >
        <View
          style={{
            width: 170,
            height: 147,
            backgroundColor: '#009DA5',
            borderRadius: 10,
          }}
        >
          <Image
            source={require('../../assets/images/addwithround.png')}
            style={{
              width: 40,
              height: 40,
              resizeMode: 'contain',
              marginTop: 15,
              marginLeft: 18,
            }}
          />

          <Text
            style={{
              fontSize: 18,
              fontWeight: 'semibold',
              color: '#F6F6F6',
              marginTop: 40,
              marginLeft: 18,
            }}
          >
            Clinic Visit
          </Text>

          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              color: '#D0D0D0',
              marginLeft: 18,
            }}
          >
            Make an appointment
          </Text>
        </View>

        <View
          style={{
            width: 170,
            height: 147,
            backgroundColor: '#F6F6F6',
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#F6F6F6',

            // 👇 iOS Shadow
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4.65,

            // 👇 Android Shadow
            elevation: 8,
          }}
        >
          <Image
            source={require('../../assets/images/homewithround.png')}
            style={{
              width: 40,
              height: 40,
              resizeMode: 'contain',
              marginTop: 15,
              marginLeft: 18,
            }}
          />

          <Text
            style={{
              fontSize: 18,
              fontWeight: 'semibold',
              color: '#323232',
              marginTop: 40,
              marginLeft: 18,
            }}
          >
            Home Visit
          </Text>

          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              color: '#858585',
              marginLeft: 18,
            }}
          >
            Call the doctor home
          </Text>
        </View>
      </View>

      {/* Amazing Features */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: 'semibold',
          color: '#000000',
          marginTop: 25,
        }}
      >
        Amazing Features
      </Text>
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            flexDirection: 'row',
            gap: 10,
            marginTop: 21,
          }}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
          >
            <View
              style={{
                width: 99,
                height: 31,
                backgroundColor: '#FFFFFF',
                borderRadius: 5,
                borderWidth: 1,
                borderColor: '#F6F6F6',

                // 👇 iOS bottom shadow
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 }, // push shadow downward
                shadowOpacity: 0.2,
                shadowRadius: 3,

                // 👇 Android bottom shadow
                elevation: 5,

                justifyContent: 'center', // centers text vertically
                alignItems: 'center', // centers text horizontally
              }}
            >
              <Text
                style={{ color: '#000000', fontWeight: 'medium', fontSize: 10 }}
              >
                Book Appointment
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
          >
            <View
              style={{
                width: 99,
                height: 31,
                backgroundColor: '#FFFFFF',
                borderRadius: 5,
                borderWidth: 1,
                borderColor: '#F6F6F6',

                // 👇 iOS bottom shadow
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 }, // push shadow downward
                shadowOpacity: 0.2,
                shadowRadius: 3,

                // 👇 Android bottom shadow
                elevation: 5,

                justifyContent: 'center', // centers text vertically
                alignItems: 'center', // centers text horizontally
              }}
            >
              <Text
                style={{ color: '#000000', fontWeight: 'medium', fontSize: 10 }}
              >
                Medical Records
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
          >
            <View
              style={{
                width: 99,
                height: 31,
                backgroundColor: '#FFFFFF',
                borderRadius: 5,
                borderWidth: 1,
                borderColor: '#F6F6F6',

                // 👇 iOS bottom shadow
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 }, // push shadow downward
                shadowOpacity: 0.2,
                shadowRadius: 3,

                // 👇 Android bottom shadow
                elevation: 5,

                justifyContent: 'center', // centers text vertically
                alignItems: 'center', // centers text horizontally
              }}
            >
              <Text
                style={{ color: '#000000', fontWeight: 'medium', fontSize: 10 }}
              >
                Find a Doctor
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
          >
            <View
              style={{
                width: 99,
                height: 31,
                backgroundColor: '#FFFFFF',
                borderRadius: 5,
                borderWidth: 1,
                borderColor: '#F6F6F6',

                // 👇 iOS bottom shadow
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 }, // push shadow downward
                shadowOpacity: 0.2,
                shadowRadius: 3,

                // 👇 Android bottom shadow
                elevation: 5,

                justifyContent: 'center', // centers text vertically
                alignItems: 'center', // centers text horizontally
              }}
            >
              <Text
                style={{ color: '#000000', fontWeight: 'medium', fontSize: 10 }}
              >
                Emergency
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
          >
            <View
              style={{
                width: 99,
                height: 31,
                backgroundColor: '#FFFFFF',
                borderRadius: 5,
                borderWidth: 1,
                borderColor: '#F6F6F6',

                // 👇 iOS bottom shadow
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 }, // push shadow downward
                shadowOpacity: 0.2,
                shadowRadius: 3,

                // 👇 Android bottom shadow
                elevation: 5,

                justifyContent: 'center', // centers text vertically
                alignItems: 'center', // centers text horizontally
              }}
            >
              <Text
                style={{ color: '#000000', fontWeight: 'medium', fontSize: 10 }}
              >
                Others
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Latest News */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: 'semibold',
          color: '#000000',
          marginTop: 21,
        }}
      >
        Latest News
      </Text>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          marginBottom: 100,
        }}
      >
        <View
          style={{
            width: 170,
            height: 147,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 23,
          }}
        >
          <Image
            source={require('../../assets/images/dental-gl.png')}
            style={{ width: 170, height: 147, resizeMode: 'cover' }}
          />
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600', // semibold
              color: '#000000',
              position: 'absolute',
              textAlign: 'center',
            }}
          >
            Dental
          </Text>
        </View>

        <View
          style={{
            width: 170,
            height: 147,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 23,
          }}
        >
          <Image
            source={require('../../assets/images/fever-gl.png')}
            style={{ width: 170, height: 147, resizeMode: 'cover' }}
          />
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600', // semibold
              color: '#000000',
              position: 'absolute',
              textAlign: 'center',
            }}
          >
            Fever
          </Text>
        </View>

        <View
          style={{
            width: 170,
            height: 147,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 23,
          }}
        >
          <Image
            source={require('../../assets/images/stomach-gl.png')}
            style={{ width: 170, height: 147, resizeMode: 'cover' }}
          />
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600', // semibold
              color: '#000000',
              position: 'absolute',
              textAlign: 'center',
            }}
          >
            Stomach
          </Text>
        </View>

        <View
          style={{
            width: 170,
            height: 147,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 23,
          }}
        >
          <Image
            source={require('../../assets/images/pregnancy-gl.png')}
            style={{ width: 170, height: 147, resizeMode: 'cover' }}
          />
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600', // semibold
              color: '#000000',
              position: 'absolute',
              textAlign: 'center',
            }}
          >
            Pregnancy
          </Text>
        </View>
        {/* ScrollView End */}
        <View
          style={{
            width: 170,
            height: 147,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 23,
          }}
        >
          <Image
            source={require('../../assets/images/pregnancy-gl.png')}
            style={{ width: 170, height: 147, resizeMode: 'cover' }}
          />
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600', // semibold
              color: '#000000',
              position: 'absolute',
              textAlign: 'center',
            }}
          >
            Pregnancy
          </Text>
        </View>
        <View
          style={{
            width: 170,
            height: 147,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 23,
          }}
        >
          <Image
            source={require('../../assets/images/pregnancy-gl.png')}
            style={{ width: 170, height: 147, resizeMode: 'cover' }}
          />
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600', // semibold
              color: '#000000',
              position: 'absolute',
              textAlign: 'center',
            }}
          >
            Pregnancy
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
