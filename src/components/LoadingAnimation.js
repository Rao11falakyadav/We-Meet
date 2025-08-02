import React from 'react';
import { View, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Text } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

const LoadingAnimation = ({ message = 'Loading...' }) => {
  return (
    <View style={styles.container}>
      <Animatable.View 
        animation="pulse" 
        iterationCount="infinite" 
        duration={1500}
        style={styles.iconContainer}
      >
        <Ionicons name="heart" size={40} color="#FF4B91" />
      </Animatable.View>
      
      <Animatable.Text 
        animation="fadeIn" 
        iterationCount={1} 
        duration={1000}
        style={styles.text}
      >
        {message}
      </Animatable.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  iconContainer: {
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
});

export default LoadingAnimation;