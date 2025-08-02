import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Title, Paragraph, Button, ProgressBar, Chip } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useRelationship } from '../context/RelationshipContext';

const ProgressScreen = () => {
  const { relationship, updateLoveLanguage } = useRelationship();
  
  // Animation references
  const progressBarRefs = useRef([]);
  const challengeRefs = useRef([]);
  const milestoneRefs = useRef([]);
  const moodContainerRef = useRef(null);
  
  // Initialize animation refs
  useEffect(() => {
    // Set up progress bar animations with staggered delay
    relationship.loveLanguages.forEach((_, index) => {
      setTimeout(() => {
        if (progressBarRefs.current[index]) {
          progressBarRefs.current[index].animate({ 0: { width: '0%' }, 1: { width: '100%' } }, 800);
        }
      }, 300 + (index * 150));
    });
    
    // Animate mood container
    setTimeout(() => {
      if (moodContainerRef.current) {
        moodContainerRef.current.fadeIn(800);
      }
    }, 1000);
  }, []);

  // Find primary love language
  const primaryLoveLanguage = [...relationship.loveLanguages].sort((a, b) => b.score - a.score)[0];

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
          Relationship Progress
        </Animatable.Text>
      </LinearGradient>

      {/* Love Languages Section */}
      <Animatable.View animation="fadeIn" duration={800}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content>
              <Title style={styles.sectionTitle}>Love Languages</Title>
              <Paragraph style={styles.paragraph}>
                Your primary love language is <Text style={styles.highlight}>{primaryLoveLanguage.name}</Text>
              </Paragraph>
              
              {relationship.loveLanguages.map((language, index) => (
                <Animatable.View 
                  key={index} 
                  style={styles.languageItem}
                  animation="fadeInLeft"
                  delay={index * 100}
                  duration={500}
                >
                  <View style={styles.languageHeader}>
                    <Text style={styles.languageName}>{language.name}</Text>
                    <Text style={styles.languageScore}>{language.score}/10</Text>
                  </View>
                  <Animatable.View
                    ref={el => progressBarRefs.current[index] = el}
                    style={styles.progressBarContainer}
                  >
                    <ProgressBar 
                      progress={language.score / 10} 
                      color={language.color} 
                      style={styles.progressBar} 
                    />
                  </Animatable.View>
                </Animatable.View>
              ))}
              
              <Button 
                mode="contained" 
                style={[styles.button, { marginTop: 16 }]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  console.log('Take love language test');
                }}
              >
                Retake Love Language Test
              </Button>
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Daily Challenges Section */}
      <Animatable.View animation="fadeIn" delay={200} duration={800}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content>
              <Title style={styles.sectionTitle}>Daily Challenges</Title>
              <Paragraph style={styles.paragraph}>
                Complete these challenges to strengthen your relationship
          </Paragraph>
          
          {relationship.challenges.map((challenge, index) => (
            <Animatable.View 
              key={challenge.id} 
              style={styles.challengeItem}
              animation="fadeInRight"
              delay={index * 150}
              duration={500}
              ref={el => challengeRefs.current[index] = el}
            >
              <TouchableOpacity 
                style={styles.challengeCheckbox}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  if (challengeRefs.current[index]) {
                    challengeRefs.current[index].pulse(500);
                  }
                  // Toggle challenge completion would go here
                }}
              >
                {challenge.completed ? (
                  <Ionicons name="checkmark-circle" size={24} color="#FF4B91" />
                ) : (
                  <Ionicons name="ellipse-outline" size={24} color="#FF4B91" />
                )}
              </TouchableOpacity>
              <View style={styles.challengeContent}>
                <Text style={[styles.challengeText, challenge.completed && styles.completedText]}>
                  {challenge.text}
                </Text>
                <Chip style={styles.categoryChip}>{challenge.category}</Chip>
              </View>
            </Animatable.View>
          ))}
          
          <Button 
            mode="outlined" 
            style={styles.outlineButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              console.log('Get new challenges');
            }}
          >
            Get New Challenges
          </Button>
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Relationship Milestones */}
      <Animatable.View animation="fadeIn" delay={400} duration={800}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content>
              <Title style={styles.sectionTitle}>Relationship Milestones</Title>
              
              {relationship.milestones.map((milestone, index) => (
                <Animatable.View 
                  key={milestone.id} 
                  style={styles.milestoneItem}
                  animation="fadeInLeft"
                  delay={index * 200}
                  duration={600}
                  ref={el => milestoneRefs.current[index] = el}
                >
                  <Animatable.View 
                    animation={milestone.completed ? "pulse" : undefined}
                    iterationCount={milestone.completed ? 1 : undefined}
                    duration={1000}
                    delay={index * 200 + 600}
                    style={[styles.milestoneIndicator, milestone.completed ? styles.completedMilestone : {}]}
                  >
                    {milestone.completed && <Ionicons name="checkmark" size={16} color="white" />}
                  </Animatable.View>
                  <View style={styles.milestoneConnector} />
                  <View style={styles.milestoneContent}>
                    <Text style={styles.milestoneText}>{milestone.text}</Text>
                    {milestone.date && (
                      <Text style={styles.milestoneDate}>{milestone.date}</Text>
                    )}
                    {!milestone.completed && !milestone.date && (
                      <Button 
                        mode="text" 
                        compact 
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                          console.log('Add date');
                        }}
                        style={styles.addDateButton}
                      >
                        Add Date
                      </Button>
                    )}
                  </View>
                </Animatable.View>
              ))}
              
              <Button 
                icon="plus" 
                mode="contained" 
                style={styles.button}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  console.log('Add milestone');
                }}
          >
            Add New Milestone
          </Button>
            </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Mood Tracker */}
      <Animatable.View animation="fadeIn" delay={600} duration={800}>
        <Card style={styles.card}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.gradientCard}
          >
            <Card.Content>
              <Title style={styles.sectionTitle}>Mood Mirror</Title>
              <Paragraph style={styles.paragraph}>
                Track and share your daily moods with your partner
              </Paragraph>
              
              <Animatable.View 
                ref={moodContainerRef}
                style={styles.moodContainer}
                animation="fadeIn"
                duration={800}
              >
                <View style={styles.moodItem}>
                  <Text style={styles.moodLabel}>Your Mood</Text>
                  <Animatable.View 
                    style={styles.moodIconContainer}
                    animation="pulse"
                    iterationCount="infinite"
                    duration={3000}
                  >
                    <Ionicons name="happy" size={48} color="#FF4B91" />
                  </Animatable.View>
                  <Text style={styles.moodText}>Happy</Text>
                </View>
                
                <View style={styles.moodDivider} />
                
                <View style={styles.moodItem}>
                  <Text style={styles.moodLabel}>Partner's Mood</Text>
                  <Animatable.View 
                    style={styles.moodIconContainer}
                    animation="pulse"
                    iterationCount="infinite"
                    duration={3000}
                    delay={1500}
                  >
                    <Ionicons name="heart" size={48} color="#FF4B91" />
                  </Animatable.View>
                  <Text style={styles.moodText}>Loving</Text>
                </View>
              </Animatable.View>
          
              <Button 
                mode="contained" 
                style={styles.button}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  console.log('Update mood');
                }}
              >
                Update Your Mood
              </Button>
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
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    elevation: 4,
    overflow: 'hidden',
    borderWidth: 0,
  },
  gradientCard: {
    borderRadius: 12,
    padding: 4,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  highlight: {
    fontWeight: 'bold',
    color: '#FF4B91',
  },
  languageItem: {
    marginBottom: 16,
  },
  languageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  languageName: {
    fontSize: 16,
  },
  languageScore: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    width: '100%',
    overflow: 'hidden',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  button: {
    backgroundColor: '#FF4B91',
    marginTop: 8,
  },
  outlineButton: {
    borderColor: '#FF4B91',
    marginTop: 16,
  },
  challengeItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  challengeCheckbox: {
    marginRight: 12,
    marginTop: 2,
  },
  challengeContent: {
    flex: 1,
  },
  challengeText: {
    fontSize: 16,
    marginBottom: 4,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  categoryChip: {
    alignSelf: 'flex-start',
    height: 24,
  },
  milestoneItem: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'flex-start',
  },
  milestoneIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FF4B91',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  completedMilestone: {
    backgroundColor: '#FF4B91',
  },
  milestoneConnector: {
    position: 'absolute',
    left: 12,
    top: 24,
    width: 2,
    height: 40,
    backgroundColor: '#FF4B91',
    opacity: 0.5,
  },
  milestoneContent: {
    marginLeft: 16,
    flex: 1,
  },
  milestoneText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  milestoneDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  addDateButton: {
    alignSelf: 'flex-start',
    marginTop: 4,
    padding: 0,
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  moodItem: {
    flex: 1,
    alignItems: 'center',
  },
  moodLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  moodIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF0F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  moodText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  moodDivider: {
    width: 1,
    backgroundColor: '#ddd',
    marginHorizontal: 16,
  },
  footer: {
    height: 24,
  },
});

export default ProgressScreen;