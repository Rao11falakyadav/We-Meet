import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { View } from 'react-native';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ProgressScreen from '../screens/ProgressScreen';
import GamesScreen from '../screens/GamesScreen';
import DiaryScreen from '../screens/DiaryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Custom animation for stack navigator
const stackScreenOptions = {
  headerShown: false,
  cardStyleInterpolator: ({ current, layouts }) => {
    return {
      cardStyle: {
        transform: [
          {
            translateX: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [layouts.screen.width, 0],
            }),
          },
        ],
        opacity: current.progress.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0, 0.5, 1],
        }),
      },
    };
  },
};

const HomeStack = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen name="Home" component={HomeScreen} />
  </Stack.Navigator>
);

const ProgressStack = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen name="Progress" component={ProgressScreen} />
  </Stack.Navigator>
);

const GamesStack = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen name="Games" component={GamesScreen} />
  </Stack.Navigator>
);

const DiaryStack = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen name="Diary" component={DiaryScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={stackScreenOptions}>
    <Stack.Screen name="Profile" component={ProfileScreen} />
  </Stack.Navigator>
);

// Custom animated tab bar icon
const AnimatedTabIcon = ({ name, color, focused }) => {
  return (
    <Animatable.View
      animation={focused ? 'pulse' : undefined}
      iterationCount={focused ? 'infinite' : undefined}
      duration={1500}
    >
      <Ionicons name={name} size={24} color={color} />
    </Animatable.View>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'HomeTab') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'ProgressTab') {
              iconName = focused ? 'heart' : 'heart-outline';
            } else if (route.name === 'GamesTab') {
              iconName = focused ? 'game-controller' : 'game-controller-outline';
            } else if (route.name === 'DiaryTab') {
              iconName = focused ? 'book' : 'book-outline';
            } else if (route.name === 'ProfileTab') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <AnimatedTabIcon name={iconName} color={color} focused={focused} />;
          },
          tabBarActiveTintColor: '#FF4B91',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
          tabBarStyle: {
            height: 60,
            paddingBottom: 10,
            paddingTop: 5,
            borderTopWidth: 0,
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
        })}
      >
        <Tab.Screen 
          name="HomeTab" 
          component={HomeStack} 
          options={{ tabBarLabel: 'Home' }}
        />
        <Tab.Screen 
          name="ProgressTab" 
          component={ProgressStack} 
          options={{ tabBarLabel: 'Progress' }}
        />
        <Tab.Screen 
          name="GamesTab" 
          component={GamesStack} 
          options={{ tabBarLabel: 'Games' }}
        />
        <Tab.Screen 
          name="DiaryTab" 
          component={DiaryStack} 
          options={{ tabBarLabel: 'Diary' }}
        />
        <Tab.Screen 
          name="ProfileTab" 
          component={ProfileStack} 
          options={{ tabBarLabel: 'Profile' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;