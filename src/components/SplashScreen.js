import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from 'react-native-paper';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    // Auto-navigate after splash animation completes
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#FF4B91', '#FF8FB1', '#FFC0D3']}
      style={styles.container}
    >
      <Animatable.View 
        animation="zoomIn"
        duration={1000}
        style={styles.logoContainer}
      >
        <Animatable.Text 
          animation="pulse" 
          iterationCount="infinite" 
          duration={1500}
          style={styles.logo}
        >
          W
        </Animatable.Text>
      </Animatable.View>
      
      <Animatable.View
        animation="fadeIn"
        delay={1000}
        duration={1000}
        style={styles.textContainer}
      >
        <Text style={styles.title}>We-Meet</Text>
        <Text style={styles.subtitle}>Strengthening bonds, one day at a time</Text>
      </Animatable.View>

      <Animatable.View 
        animation="fadeIn"
        delay={1500}
        duration={1000}
        style={styles.heartContainer}
      >
        <Animatable.View 
          animation="pulse"
          iterationCount="infinite"
          duration={1500}
          style={styles.heart}
        />
      </Animatable.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  logo: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#FF4B91',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    marginTop: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0.5, height: 0.5 },
    textShadowRadius: 1,
  },
  heartContainer: {
    position: 'absolute',
    bottom: height * 0.15,
  },
  heart: {
    width: 30,
    height: 30,
    backgroundColor: 'white',
    transform: [
      { rotate: '45deg' }
    ],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default SplashScreen;