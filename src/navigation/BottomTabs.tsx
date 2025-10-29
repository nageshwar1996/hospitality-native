import React from 'react';
import { View, Text, Image } from 'react-native';
import { CurvedBottomBar } from 'react-native-curved-bottom-bar';
import HomeScreen from '../pages/home/HomeScreen';

export default function BottomTabs() {
  return (
    <CurvedBottomBar.Navigator
      screenListeners={{}}
      screenOptions={{ headerShown: false }}
      defaultScreenOptions={{}}
      backBehavior="history"
      type="DOWN"
      circlePosition="CENTER"
      style={{}}
      height={80}
      width={undefined}
      circleWidth={60}
      bgColor="#FFFFFF"
      borderColor="#E0E0E0"
      borderWidth={{}}
      id="bottom-tabs"
      borderTopLeftRight={false}
      shadowStyle={{}}
      initialRouteName="Home"
      // renderCircle={({
      //   selectedTab,
      //   navigate,
      // }: {
      //   selectedTab: any;
      //   navigate: any;
      // }) => (
      //   <View
      //     style={{
      //       width: 35,
      //       height: 35,
      //       borderRadius: 27.5,
      //       backgroundColor: '#009DA5',
      //       alignItems: 'center',
      //       bottom: 5,
      //     }}
      //   >
      //     <Image
      //       source={require('../assets/images/nav-query.png')}
      //       style={{ width: 45, height: 45 }}
      //     />
      //     <Text
      //       style={{
      //         color: '#000',
      //         fontSize: 12,
      //         fontWeight: '400',
      //       }}
      //     >
      //       Get Help
      //     </Text>
      //   </View>
      // )}
      renderCircle={({
        selectedTab,
        navigate,
      }: {
        selectedTab: any;
        navigate: any;
      }) => (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            bottom: 15, // moves entire block up to match other tabs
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
      
      tabBar={({
        routeName,
        selectedTab,
        navigate,
      }: {
        routeName: any;
        selectedTab: any;
        navigate: any;
      }) => {
        const getTabIcon = (routeName: string) => {
          switch (routeName) {
            case 'Home':
              return (
                <View
                  style={{ alignItems: 'center', justifyContent: 'center' }}
                >
                  <Image
                    source={require('../assets/images/nav-home.png')}
                    style={{
                      width: 24,
                      height: 24,
                      tintColor:
                        routeName === selectedTab ? '#009DA5' : '#8E8E8E',
                      marginBottom: 8,
                    }}
                  />
                  <Text
                    style={{
                      color: routeName === selectedTab ? '#000' : '#8E8E8E',
                      fontSize: 12,
                      fontWeight: 'regular',
                    }}
                  >
                    Home
                  </Text>
                </View>
              );
            case 'SMS':
              return (
                <View
                  style={{ alignItems: 'center', justifyContent: 'center' }}
                >
                  <Image
                    source={require('../assets/images/nav-sms.png')}
                    style={{
                      width: 26,
                      height: 26,
                      tintColor:
                        routeName === selectedTab ? '#009DA5' : '#8E8E8E',
                      marginBottom: 8,
                    }}
                  />
                  <Text
                    style={{
                      color: routeName === selectedTab ? '#000' : '#8E8E8E',
                      fontSize: 12,
                      fontWeight: 'regular',
                    }}
                  >
                    SMS
                  </Text>
                </View>
              );
            case 'Calendar':
              return (
                <View
                  style={{ alignItems: 'center', justifyContent: 'center' }}
                >
                  <Image
                    source={require('../assets/images/nav-calendar.png')}
                    style={{
                      width: 24,
                      height: 24,
                      tintColor:
                        routeName === selectedTab ? '#009DA5' : '#8E8E8E',
                      marginBottom: 8,
                    }}
                  />
                  <Text
                    style={{
                      color: routeName === selectedTab ? '#000' : '#8E8E8E',
                      fontSize: 12,
                      fontWeight: 'regular',
                    }}
                  >
                    Calendar
                  </Text>
                </View>
              );
            case 'Profile':
              return (
                <View
                  style={{ alignItems: 'center', justifyContent: 'center' }}
                >
                  <Image
                    source={require('../assets/images/nav-profile.png')}
                    style={{
                      width: 24,
                      height: 24,
                      tintColor:
                        routeName === selectedTab ? '#009DA5' : '#8E8E8E',
                      marginBottom: 8,
                    }}
                  />
                  <Text
                    style={{
                      color: routeName === selectedTab ? '#000' : '#8E8E8E',
                      fontSize: 12,
                      fontWeight: 'regular',
                    }}
                  >
                    Profile
                  </Text>
                </View>
              );
            default:
              return null;
          }
        };

        return (
          <View onTouchEnd={() => navigate(routeName)}>
            {getTabIcon(routeName)}
          </View>
        );
      }}
    >
      <CurvedBottomBar.Screen
        name="Home"
        position="LEFT"
        component={HomeScreen}
      />
      <CurvedBottomBar.Screen
        name="SMS"
        position="LEFT"
        component={SMSScreen}
      />
      <CurvedBottomBar.Screen
        name="HelpCenter"
        position="CENTER"
        component={HelpCenterScreen}
      />
      <CurvedBottomBar.Screen
        name="Calendar"
        position="RIGHT"
        component={CalendarScreen}
      />
      <CurvedBottomBar.Screen
        name="Profile"
        position="RIGHT"
        component={ProfileScreen}
      />
    </CurvedBottomBar.Navigator>
  );
}

const SMSScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>SMS</Text>
    </View>
  );
};

const CalendarScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Calendar</Text>
    </View>
  );
};

const HelpCenterScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Help Center</Text>
    </View>
  );
};

const ProfileScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Profile</Text>
    </View>
  );
};
