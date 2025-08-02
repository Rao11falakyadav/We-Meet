import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Title, Paragraph, Button, IconButton } from 'react-native-paper';
import { differenceInDays, format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useRelationship } from '../context/RelationshipContext';
import { generateLoveNote, generateLoveReminder } from '../utils/helpers';

const HomeScreen = () => {
  const { relationship, updateGoal, sendHug } = useRelationship();
  
  const [loveNote, setLoveNote] = useState(generateLoveNote());
  const [randomReminder, setRandomReminder] = useState(generateLoveReminder());
  const [isHugging, setIsHugging] = useState(false);
  
  // Animation references
  const heartRef = useRef(null);
  const hugTextRef = useRef(null);
  const hugCardRef = useRef(null);
  
  useEffect(() => {
    // Initial animations when screen loads
    setTimeout(() => {
      if (heartRef.current) {
        heartRef.current.pulse(1500);
      }
    }, 1500);
  }, []);

  const daysTogether = differenceInDays(
    new Date(), 
    new Date(relationship.startDate)
  );

  const upcomingSpecialDates = relationship.specialDates
    .filter(item => new Date(item.date) > new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#FF4B91', '#FF8FB1']}
        style={styles.header}
      >
        <Animatable.Text 
          animation="pulse" 
          iterationCount="infinite" 
          duration={2000} 
          style={styles.headerText}
        >
          We-Meet
        </Animatable.Text>
      </LinearGradient>

      {/* Days Together Counter */}
      <Animatable.View animation="fadeIn" duration={1000}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content style={styles.centeredContent}>
              <Animatable.Text 
                animation="zoomIn" 
                duration={1500} 
                style={styles.daysCount}
              >
                {daysTogether}
              </Animatable.Text>
              <Paragraph style={styles.daysText}>Days Together</Paragraph>
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Random Love Reminder */}
      <Animatable.View animation="fadeIn" delay={200} duration={1000}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content>
              <View style={styles.reminderHeader}>
                <Animatable.View animation="pulse" iterationCount="infinite" duration={2500}>
                  <Ionicons name="heart" size={24} color="#FF4B91" />
                </Animatable.View>
                <Title style={styles.reminderTitle}>Daily Reminder</Title>
              </View>
              <Paragraph style={styles.reminderText}>{randomReminder}</Paragraph>
              <Button 
                mode="contained" 
                style={styles.button}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  const randomIndex = Math.floor(Math.random() * loveReminders.length);
                  setRandomReminder(loveReminders[randomIndex]);
                }}
              >
                New Reminder
              </Button>
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Shared Goals */}
      <Animatable.View animation="fadeIn" delay={400} duration={1000}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Title style={styles.sectionTitle}>Our Goals</Title>
                <IconButton 
                  icon="plus" 
                  size={20} 
                  color="#FF4B91" 
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    console.log('Add goal');
                  }} 
                />  
              </View>
          
              {relationship.goals.map(goal => (
                <View key={goal.id} style={styles.goalItem}>
                  <TouchableOpacity 
                    style={styles.checkbox}
                    onPress={() => {
                      // Toggle goal completion status
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      updateGoal(goal.id, { completed: !goal.completed });
                    }}
                  >
                    {goal.completed ? (
                      <Ionicons name="checkmark-circle" size={24} color="#FF4B91" />
                    ) : (
                      <Ionicons name="ellipse-outline" size={24} color="#FF4B91" />
                    )}
                  </TouchableOpacity>
                  <Text style={[styles.goalText, goal.completed && styles.completedGoal]}>
                    {goal.text}
                  </Text>
                </View>
              ))}
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Special Dates Reminder */}
      {upcomingSpecialDates.length > 0 && (
        <Animatable.View animation="fadeIn" delay={600} duration={1000}>
          <Card style={styles.card}>
            <LinearGradient
              colors={['#FFF', '#FFF0F5']}
              style={styles.gradientCard}
            >
              <Card.Content>
                <Title style={styles.sectionTitle}>Upcoming Special Dates</Title>
                {upcomingSpecialDates.slice(0, 2).map((item, index) => (
                  <Animatable.View 
                    key={index} 
                    style={styles.dateItem}
                    animation="fadeInLeft"
                    delay={index * 300}
                    duration={800}
                  >
                    <Ionicons name="calendar" size={24} color="#FF4B91" />
                    <View style={styles.dateInfo}>
                      <Text style={styles.dateTitle}>{item.title}</Text>
                      <Text style={styles.dateText}>
                        {format(new Date(item.date), 'MMMM dd, yyyy')}
<TouchableOpacity
  accessible={true}
  accessibilityLabel="Create new goal"
  accessibilityHint="Opens form to create a new relationship goal"
>
  {/* Button content */}
</TouchableOpacity>                      </Text>
                    </View>
                  </Animatable.View>
                ))}
              </Card.Content>
            </LinearGradient>
          </Card>
        </Animatable.View>
      )}

      {/* Love Note */}
      <Animatable.View animation="fadeIn" delay={800} duration={1000}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content>
              <Title style={styles.sectionTitle}>Love Note</Title>
              <Animatable.Text 
                animation="fadeIn" 
                duration={2000} 
                style={styles.loveNote}
              >
                {loveNote}
              </Animatable.Text>
              <Button 
                mode="outlined" 
                style={styles.outlineButton}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  const newNote = generateLoveNote();
                  setLoveNote(newNote);
                }}
              >
                Generate New Note
              </Button>
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Virtual Hug */}
      <Animatable.View 
        ref={hugCardRef}
        animation="fadeIn" 
        delay={1000} 
        duration={1000}
      >
        <Card style={[styles.card, styles.hugCard]}>
          <LinearGradient
            colors={['#FFC0D3', '#FFD6E0']}
            style={styles.gradientCard}
          >
            <Card.Content style={styles.centeredContent}>
              <Animatable.View 
                ref={heartRef}
                animation={isHugging ? "bounceIn" : "pulse"}
                iterationCount={isHugging ? 1 : "infinite"}
                duration={isHugging ? 1000 : 3000}
                onAnimationEnd={() => isHugging && setIsHugging(false)}
              >
                <TouchableOpacity 
                  style={styles.hugButton}
                  onPress={() => {
                    // Play haptic feedback
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    
                    // Trigger animations
                    setIsHugging(true);
                    if (heartRef.current) {
                      heartRef.current.bounceIn(1000);
                    }
                    if (hugCardRef.current) {
                      hugCardRef.current.pulse(800);
                    }
                    if (hugTextRef.current) {
                      hugTextRef.current.flash(800);
                    }
                    
                    // Update relationship context
                    sendHug();
                  }}
                >
                  <Ionicons name="heart" size={40} color="white" />
                </TouchableOpacity>
              </Animatable.View>
              <Animatable.Text 
                ref={hugTextRef}
                style={styles.hugText}
              >
                Send a Virtual Hug
                {relationship.hugStreak > 0 && (
                  <Text style={styles.streakText}> • {relationship.hugStreak} day streak</Text>
                )}
              </Animatable.Text>
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      <View style={styles.footer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    elevation: 4,
    overflow: 'hidden',
    borderWidth: 0,
  },
  gradientCard: {
    borderRadius: 16,
    padding: 4,
  },
  centeredContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysCount: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#FF4B91',
    textShadowColor: 'rgba(255, 75, 145, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  daysText: {
    fontSize: 16,
    color: '#666',
  },
  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reminderTitle: {
    marginLeft: 8,
    fontSize: 18,
  },
  reminderText: {
    fontSize: 16,
    fontStyle: 'italic',
    marginBottom: 16,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#FF4B91',
    marginTop: 8,
  },
  outlineButton: {
    borderColor: '#FF4B91',
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 8,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    marginRight: 12,
  },
  goalText: {
    fontSize: 16,
    flex: 1,
  },
  completedGoal: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  dateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateInfo: {
    marginLeft: 12,
  },
  dateTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 14,
    color: '#666',
  },
  loveNote: {
    fontSize: 16,
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: 16,
  },
  hugCard: {
    marginBottom: 24,
  },
  hugButton: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FF4B91',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    shadowColor: '#FF4B91',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  hugText: {
    fontSize: 16,
    color: '#FF4B91',
    fontWeight: 'bold',
  },
  streakText: {
    fontSize: 14,
    color: '#FF4B91',
    fontWeight: 'normal',
  },
  footer: {
    height: 24,
  },
});

export default HomeScreen;