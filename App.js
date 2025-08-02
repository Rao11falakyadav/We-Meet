import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, LogBox } from 'react-native';
import { Provider as PaperProvider, DefaultTheme } from 'react-native-paper';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RelationshipProvider } from './src/context/RelationshipContext';
import SplashScreen from './src/components/SplashScreen';
import * as Haptics from 'expo-haptics';

// Ignore specific warnings that might appear due to dependencies
LogBox.ignoreLogs([
  'Animated: `useNativeDriver` was not specified',
  'ViewPropTypes will be removed from React Native',
]);

// Define the theme
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#FF4B91',
    accent: '#5272F2',
    background: '#f8f8f8',
    surface: '#FFFFFF',
    text: '#333333',
    placeholder: '#888888',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  roundness: 12,
  animation: {
    scale: 1.0,
  },
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Handle splash screen completion
  const handleSplashComplete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsLoading(false);
  };

  // Simulate data loading
  useEffect(() => {
    // Any initial data loading or setup can be done here
    // For now, we'll just use the splash screen timing
  }, []);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <RelationshipProvider>
          <StatusBar style={isLoading ? "light" : "auto"} />
          {isLoading ? (
            <SplashScreen onFinish={handleSplashComplete} />
          ) : (
            <AppNavigator />
          )}
        </RelationshipProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
