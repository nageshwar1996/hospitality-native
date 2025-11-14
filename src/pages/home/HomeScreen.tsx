import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { axiosInstance } from '../../api/axiosInstance';

export default function HomeScreen() {
  const [homeData, setHomeData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const res = await axiosInstance.get('/home');
      if (res.data.success && res.data.data.length > 0) {
        setHomeData(res.data.data[0]); // only one home object expected
      }
    } catch (error: any) {
      console.error(
        'Error fetching home data:',
        JSON.stringify(error.response.data),
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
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
  }

  if (!homeData) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text>No data available</Text>
      </View>
    );
  }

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

      {/* Visits section (Dynamic) */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 25,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        {homeData?.visits?.map((v: any, i: number) => (
          <View
            key={i}
            style={{
              width: 170,
              height: 147,
              backgroundColor: i === 0 ? '#009DA5' : '#F6F6F6',
              borderRadius: 10,
              borderWidth: 1,
              borderColor: '#F6F6F6',
              elevation: 5,
            }}
          >
            <Image
              source={
                i === 0
                  ? require('../../assets/images/addwithround.png')
                  : require('../../assets/images/homewithround.png')
              }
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
                fontWeight: '600',
                color: i === 0 ? '#F6F6F6' : '#323232',
                marginTop: 40,
                marginLeft: 18,
              }}
            >
              {v.title}
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                color: i === 0 ? '#D0D0D0' : '#858585',
                marginLeft: 18,
              }}
            >
              {v.description}
            </Text>
          </View>
        ))}
      </View>

      {/* Features section (Dynamic) */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: '600',
          color: '#000000',
          marginTop: 25,
        }}
      >
        Amazing Features
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexDirection: 'row',
          gap: 10,
          marginTop: 21,
        }}
      >
        {homeData?.features?.map((f: any, i: number) => (
          <TouchableOpacity
            key={i}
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
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.2,
                shadowRadius: 3,
                elevation: 5,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text
                style={{ color: '#000000', fontWeight: '500', fontSize: 10 }}
              >
                {f.name}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* News section (Dynamic) */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: '600',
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
        {homeData?.news?.map((n: any, i: number) => (
          <View
            key={i}
            style={{
              width: 170,
              height: 147,
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 23,
            }}
          >
            <Image
              source={
                i % 2 === 0
                  ? require('../../assets/images/dental-gl.png')
                  : require('../../assets/images/fever-gl.png')
              }
              style={{ width: 170, height: 147, resizeMode: 'cover' }}
            />
            <Text
              style={{
                fontSize: 20,
                fontWeight: '600',
                color: '#000000',
                position: 'absolute',
                textAlign: 'center',
              }}
            >
              {n.name}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
