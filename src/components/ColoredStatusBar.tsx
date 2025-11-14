import React from 'react';
import { View, StatusBar, Platform } from 'react-native';

interface Props {
  backgroundColor?: string;
  barStyle?: 'light-content' | 'dark-content';
}

/**
 * Cross-version StatusBar that works on Android 13–15 and iOS
 */
const ColoredStatusBar: React.FC<Props> = ({
  backgroundColor = '#009DA5',
  barStyle = 'light-content',
}) => {
  return (
    <View
      style={{
        height: Platform.OS === 'android' ? StatusBar.currentHeight : 44, // 44 for iPhones with notch
        backgroundColor,
      }}
    >
      <StatusBar
        translucent
        backgroundColor={backgroundColor}
        barStyle={barStyle}
      />
    </View>
  );
};

export default ColoredStatusBar;
