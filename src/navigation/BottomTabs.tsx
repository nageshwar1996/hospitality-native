import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { CurvedBottomBar } from 'react-native-curved-bottom-bar';
import HomeScreen from '../pages/home/HomeScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './types'; // adjust path if needed

// ✅ Fix TypeScript errors for CurvedBottomBar
const CurvedBottomBarNavigator: any = CurvedBottomBar.Navigator;
const CurvedBottomBarScreen: any = CurvedBottomBar.Screen;

// ✅ Typed navigation for Profile screen
type ProfileScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Profile'
>;

export default function BottomTabs() {
  return (
    <CurvedBottomBarNavigator
      screenListeners={{}}
      screenOptions={{ headerShown: false }}
      type="DOWN"
      circlePosition="CENTER"
      height={80}
      circleWidth={60}
      bgColor="#FFFFFF"
      borderColor="#E0E0E0"
      id="bottom-tabs"
      initialRouteName="Home"
      renderCircle={({ selectedTab }: { selectedTab: string }) => (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            bottom: 15,
          }}
        >
          {/* Circle button */}
          <View
            style={{
              width: 55,
              height: 55,
              borderRadius: 27.5,
              backgroundColor: '#009DA5',
              alignItems: 'center',
              justifyContent: 'center',
              elevation: 5,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 3,
              top: 3,
            }}
          >
            <Image
              source={require('../assets/images/nav-query.png')}
              style={{ width: 45, height: 45 }}
            />
          </View>

          {/* Label below the circle */}
          <Text
            style={{
              color: selectedTab === 'HelpCenter' ? '#000' : '#8E8E8E',
              fontSize: 12,
              fontWeight: '400',
              textAlign: 'center',
              marginTop: 9,
            }}
          >
            Get Help
          </Text>
        </View>
      )}
      tabBar={({ routeName, selectedTab, navigate }: any) => {
        const isActive = routeName === selectedTab;
        const tintColor = isActive ? '#009DA5' : '#8E8E8E';
        const textColor = isActive ? '#000' : '#8E8E8E';

        const icons: Record<string, any> = {
          Home: require('../assets/images/nav-home.png'),
          SMS: require('../assets/images/nav-sms.png'),
          Calendar: require('../assets/images/nav-calendar.png'),
          Profile: require('../assets/images/nav-profile.png'),
        };

        return (
          <TouchableOpacity onPress={() => navigate(routeName)}>
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Image
                source={icons[routeName]}
                style={{
                  width: 24,
                  height: 24,
                  tintColor,
                  marginBottom: 8,
                }}
              />
              <Text style={{ color: textColor, fontSize: 12 }}>{routeName}</Text>
            </View>
          </TouchableOpacity>
        );
      }}
    >
      {/* ✅ Tabs */}
      <CurvedBottomBarScreen name="Home" position="LEFT" component={HomeScreen} />
      <CurvedBottomBarScreen name="SMS" position="LEFT" component={SMSScreen} />
      <CurvedBottomBarScreen
        name="HelpCenter"
        position="CENTER"
        component={HelpCenterScreen}
      />
      <CurvedBottomBarScreen
        name="Calendar"
        position="RIGHT"
        component={CalendarScreen}
      />
      <CurvedBottomBarScreen
        name="Profile"
        position="RIGHT"
        component={ProfileScreen}
      />
    </CurvedBottomBarNavigator>
  );
}

/* ✅ Individual Screens */
const SMSScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>SMS</Text>
  </View>
);

const CalendarScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Calendar</Text>
  </View>
);

const HelpCenterScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Help Center</Text>
  </View>
);

const ProfileScreen = () => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('accessToken'); // ✅ Clear stored token
      navigation.replace('Login'); // ✅ Redirect to login
    } catch (error) {
      console.error('Error during logout:', error);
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
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Profile</Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: '#009DA5',
          paddingVertical: 12,
          paddingHorizontal: 30,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16 }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};
