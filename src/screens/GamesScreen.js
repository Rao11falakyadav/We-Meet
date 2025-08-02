import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Animated, Easing } from 'react-native';
import { Text, Card, Title, Paragraph, Button, Dialog, Portal, RadioButton } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

const GamesScreen = () => {
  const [quizVisible, setQuizVisible] = useState(false);
  const [spinWheelVisible, setSpinWheelVisible] = useState(false);
  const [wouldYouRatherVisible, setWouldYouRatherVisible] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  
  // Animation values
  const spinAnim = useRef(new Animated.Value(0)).current;
  const gameCardRefs = useRef([]);
  const spinArrowRef = useRef(null);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [spinResult, setSpinResult] = useState('');
  const [wouldYouRatherOption, setWouldYouRatherOption] = useState('');

  // Sample quiz questions
  const quizQuestions = [
    {
      question: "What is your partner's favorite food?",
      options: ['Pizza', 'Sushi', 'Pasta', 'Tacos'],
      correctAnswer: 'Sushi'
    },
    {
      question: "What is your partner's dream vacation destination?",
      options: ['Paris', 'Bali', 'New York', 'Tokyo'],
      correctAnswer: 'Bali'
    },
    {
      question: "What is your partner's favorite movie genre?",
      options: ['Comedy', 'Romance', 'Action', 'Horror'],
      correctAnswer: 'Romance'
    }
  ];

  // Sample spin wheel options
  const spinWheelOptions = [
    'Truth: Share your first impression of me',
    'Dare: Send a selfie right now',
    'Challenge: Cook a meal together this week',
    'Challenge: No phones during our next date'
  ];

  // Sample would you rather questions
  const wouldYouRatherQuestions = [
    {
      option1: 'Have a candlelit dinner at home',
      option2: 'Go out to a fancy restaurant'
    },
    {
      option1: 'Travel to a new country together',
      option2: 'Explore hidden gems in your hometown'
    },
    {
      option1: 'Stay in and watch movies all day',
      option2: 'Go on an outdoor adventure'
    }
  ];

  const handleSpinWheel = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsSpinning(true);
    setSpinWheelVisible(true);
    
    // Animate the wheel spinning
    Animated.timing(spinAnim, {
      toValue: 10 + Math.floor(Math.random() * 10), // Random number of full rotations
      duration: 3000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true
    }).start(() => {
      setIsSpinning(false);
      const randomIndex = Math.floor(Math.random() * spinWheelOptions.length);
      setSpinResult(spinWheelOptions[randomIndex]);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Pulse the arrow when result is shown
      if (spinArrowRef.current) {
        spinArrowRef.current.pulse(1000);
      }
    });
  };

  const handleWouldYouRather = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const randomIndex = Math.floor(Math.random() * wouldYouRatherQuestions.length);
    setWouldYouRatherOption(wouldYouRatherQuestions[randomIndex]);
    setWouldYouRatherVisible(true);
  };

  const startQuiz = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setQuizVisible(true);
  };

  const nextQuestion = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setQuizVisible(false);
    }
  };
  
  // Initialize animations
  useEffect(() => {
    // Animate game cards with staggered delay
    gameCardRefs.current.forEach((card, index) => {
      if (card) {
        setTimeout(() => {
          card.fadeIn(800);
        }, index * 200);
      }
    });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#FF4B91', '#FF8FB1']}
        style={styles.header}
      >
        <Animatable.Text 
          animation="fadeIn" 
          duration={1000} 
          style={styles.headerText}
        >
          Couple Games
        </Animatable.Text>
      </LinearGradient>

      <View style={styles.gamesGrid}>
        {/* Quiz Game Card */}
        <Animatable.View 
          ref={el => gameCardRefs.current[0] = el}
          style={styles.gameCardContainer}
          animation="fadeIn"
          duration={500}
          useNativeDriver
        >
          <TouchableOpacity 
            style={styles.gameCard} 
            onPress={startQuiz}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#FFF', '#FFF0F5']}
              style={styles.gradientCard}
            >
              <Animatable.View 
                animation="pulse" 
                iterationCount="infinite" 
                duration={3000}
                style={[styles.gameIconContainer, { backgroundColor: '#FF4B91' }]}
              >
                <Ionicons name="help" size={40} color="white" />
              </Animatable.View>
              <Text style={styles.gameTitle}>How Well Do You Know Each Other?</Text>
              <Text style={styles.gameDescription}>Test your knowledge about your partner with fun questions</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animatable.View>

        {/* Spin the Wheel Game Card */}
        <Animatable.View 
          ref={el => gameCardRefs.current[1] = el}
          style={styles.gameCardContainer}
          animation="fadeIn"
          duration={500}
          useNativeDriver
        >
          <TouchableOpacity 
            style={styles.gameCard} 
            onPress={handleSpinWheel}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#FFF', '#FFF0F5']}
              style={styles.gradientCard}
            >
              <Animatable.View 
                animation="pulse" 
                iterationCount="infinite" 
                duration={3000}
                delay={500}
                style={[styles.gameIconContainer, { backgroundColor: '#5272F2' }]}
              >
                <Ionicons name="refresh" size={40} color="white" />
              </Animatable.View>
              <Text style={styles.gameTitle}>Spin the Wheel</Text>
              <Text style={styles.gameDescription}>Truth, Dare, or Challenge - let the wheel decide!</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animatable.View>

        {/* Would You Rather Game Card */}
        <Animatable.View 
          ref={el => gameCardRefs.current[2] = el}
          style={styles.gameCardContainer}
          animation="fadeIn"
          duration={500}
          useNativeDriver
        >
          <TouchableOpacity 
            style={styles.gameCard} 
            onPress={handleWouldYouRather}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#FFF', '#FFF0F5']}
              style={styles.gradientCard}
            >
              <Animatable.View 
                animation="pulse" 
                iterationCount="infinite" 
                duration={3000}
                delay={1000}
                style={[styles.gameIconContainer, { backgroundColor: '#FFB26B' }]}
              >
                <Ionicons name="git-compare" size={40} color="white" />
              </Animatable.View>
              <Text style={styles.gameTitle}>Would You Rather</Text>
              <Text style={styles.gameDescription}>Choose between two romantic scenarios</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animatable.View>

        {/* Love Story Generator Card */}
        <Animatable.View 
          ref={el => gameCardRefs.current[3] = el}
          style={styles.gameCardContainer}
          animation="fadeIn"
          duration={500}
          useNativeDriver
        >
          <TouchableOpacity 
            style={styles.gameCard} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              console.log('Open love story generator');
            }}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['#FFF', '#FFF0F5']}
              style={styles.gradientCard}
            >
              <Animatable.View 
                animation="pulse" 
                iterationCount="infinite" 
                duration={3000}
                delay={1500}
                style={[styles.gameIconContainer, { backgroundColor: '#939B62' }]}
              >
                <Ionicons name="book" size={40} color="white" />
              </Animatable.View>
              <Text style={styles.gameTitle}>Love Story Generator</Text>
              <Text style={styles.gameDescription}>Create your future love story with AI</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animatable.View>
      </View>

      {/* Quiz Dialog */}
      <Portal>
        <Dialog visible={quizVisible} onDismiss={() => setQuizVisible(false)} style={styles.dialog}>
          <Dialog.Title>Question {currentQuestion + 1}/{quizQuestions.length}</Dialog.Title>
          <Dialog.Content>
            <Paragraph style={styles.quizQuestion}>{quizQuestions[currentQuestion]?.question}</Paragraph>
            <RadioButton.Group onValueChange={value => setSelectedAnswer(value)} value={selectedAnswer}>
              {quizQuestions[currentQuestion]?.options.map((option, index) => (
                <RadioButton.Item key={index} label={option} value={option} />
              ))}
            </RadioButton.Group>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setQuizVisible(false)}>Cancel</Button>
            <Button onPress={nextQuestion} disabled={!selectedAnswer}>
              {currentQuestion < quizQuestions.length - 1 ? 'Next' : 'Finish'}
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Spin Wheel Result Dialog */}
      <Portal>
        <Dialog visible={spinWheelVisible} onDismiss={() => setSpinWheelVisible(false)} style={styles.dialog}>
          <Dialog.Title>The Wheel Has Spoken!</Dialog.Title>
          <Dialog.Content>
            <View style={styles.spinResultContainer}>
              {isSpinning ? (
                <Animated.View
                  style={{
                    transform: [{
                      rotate: spinAnim.interpolate({
                        inputRange: [0, 10],
                        outputRange: ['0deg', '3600deg']
                      })
                    }]
                  }}
                >
                  <View style={styles.wheelContainer}>
                    {spinWheelOptions.map((_, index) => (
                      <View 
                        key={index} 
                        style={[
                          styles.wheelSection,
                          { transform: [{ rotate: `${index * (360 / spinWheelOptions.length)}deg` }] }
                        ]}
                      />
                    ))}
                  </View>
                </Animated.View>
              ) : (
                <>
                  <Animatable.View ref={spinArrowRef}>
                    <Ionicons name="arrow-down" size={40} color="#FF4B91" style={styles.spinArrow} />
                  </Animatable.View>
                  <Animatable.Text 
                    animation="fadeIn" 
                    duration={500} 
                    style={styles.spinResult}
                  >
                    {spinResult}
                  </Animatable.Text>
                </>
              )}
            </View>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setSpinWheelVisible(false)}>Close</Button>
            <Button onPress={handleSpinWheel}>Spin Again</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Would You Rather Dialog */}
      <Portal>
        <Dialog visible={wouldYouRatherVisible} onDismiss={() => setWouldYouRatherVisible(false)} style={styles.dialog}>
          <Dialog.Title>Would You Rather...</Dialog.Title>
          <Dialog.Content>
            <Animatable.View animation="fadeInLeft" duration={500}>
              <TouchableOpacity 
                style={styles.wouldYouRatherOption}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <LinearGradient
                  colors={['#FFF0F5', '#FFE5EC']}
                  style={styles.gradientOption}
                >
                  <Text style={styles.wouldYouRatherText}>{wouldYouRatherOption?.option1}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animatable.View>
            
            <Animatable.Text 
              animation="pulse" 
              iterationCount="infinite" 
              duration={2000}
              style={styles.orText}
            >
              OR
            </Animatable.Text>
            
            <Animatable.View animation="fadeInRight" duration={500}>
              <TouchableOpacity 
                style={styles.wouldYouRatherOption}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <LinearGradient
                  colors={['#FFF0F5', '#FFE5EC']}
                  style={styles.gradientOption}
                >
                  <Text style={styles.wouldYouRatherText}>{wouldYouRatherOption?.option2}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animatable.View>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setWouldYouRatherVisible(false)}>Close</Button>
            <Button onPress={handleWouldYouRather}>Next Question</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <View style={styles.footer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FF4B91',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  gamesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 16,
  },
  gameCardContainer: {
    width: '48%',
    marginBottom: 16,
  },
  gameCard: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
  },
  gradientCard: {
    padding: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  gameIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  gameTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  gameDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  dialog: {
    borderRadius: 12,
  },
  quizQuestion: {
    fontSize: 18,
    marginBottom: 16,
  },
  spinResultContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  wheelContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#FF4B91',
    overflow: 'hidden',
    position: 'relative',
  },
  wheelSection: {
    position: 'absolute',
    width: '50%',
    height: '50%',
    left: '50%',
    top: 0,
    backgroundColor: '#FF4B91',
    transformOrigin: 'bottom left',
  },
  spinArrow: {
    marginBottom: 8,
  },
  spinResult: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FF4B91',
  },
  wouldYouRatherOption: {
    borderRadius: 8,
    marginVertical: 8,
    overflow: 'hidden',
  },
  gradientOption: {
    padding: 16,
    borderRadius: 8,
  },
  wouldYouRatherText: {
    fontSize: 16,
    textAlign: 'center',
  },
  orText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 8,
  },
  footer: {
    height: 24,
  },
});

export default GamesScreen;