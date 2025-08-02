import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const RelationshipContext = createContext();

export const useRelationship = () => useContext(RelationshipContext);

export const RelationshipProvider = ({ children }) => {
  const [relationship, setRelationship] = useState({
    startDate: new Date('2023-01-01').toISOString(), // Example date
    partnerName: 'Partner',
    userName: 'You',
    specialDates: [
      { id: '1', date: new Date('2023-08-14').toISOString(), title: 'Anniversary' },
      { id: '2', date: new Date('2023-09-22').toISOString(), title: 'Birthday' },
    ],
    goals: [
      { id: '1', text: 'Travel to Paris', completed: false },
      { id: '2', text: 'Learn to cook together', completed: true },
      { id: '3', text: 'Watch sunset at the beach', completed: false },
    ],
    loveLanguages: [
      { name: 'Words of Affirmation', score: 8, color: '#FF4B91' },
      { name: 'Quality Time', score: 7, color: '#FF7676' },
      { name: 'Receiving Gifts', score: 5, color: '#FFB26B' },
      { name: 'Acts of Service', score: 6, color: '#939B62' },
      { name: 'Physical Touch', score: 9, color: '#5272F2' },
    ],
    challenges: [
      { id: '1', text: 'Say something kind today', completed: false, category: 'Words of Affirmation' },
      { id: '2', text: 'Plan a date night this week', completed: true, category: 'Quality Time' },
      { id: '3', text: 'Give a small surprise gift', completed: false, category: 'Receiving Gifts' },
      { id: '4', text: 'Help with a chore without being asked', completed: false, category: 'Acts of Service' },
    ],
    milestones: [
      { id: '1', text: 'First Date', date: '2023-01-15', completed: true },
      { id: '2', text: 'First Kiss', date: '2023-01-30', completed: true },
      { id: '3', text: 'Said "I Love You"', date: '2023-03-14', completed: true },
      { id: '4', text: 'Met the Parents', date: '2023-05-20', completed: false },
      { id: '5', text: 'Moved In Together', date: null, completed: false },
    ],
    diaryEntries: [
      {
        id: '1',
        type: 'voice',
        date: '2023-07-15',
        duration: '1:24',
        title: 'Our Beach Day',
      },
      {
        id: '2',
        type: 'text',
        date: '2023-07-10',
        content: 'Today was amazing. We went hiking and saw the most beautiful sunset from the mountain top. I love creating these memories with you.',
        title: 'Mountain Hike',
      },
    ],
    scheduledMessages: [
      {
        id: '1',
        content: 'Remember our first date? I was so nervous but you made me feel so comfortable. I knew then that you were special.',
        scheduledDate: '2023-08-15',
        type: 'text',
      },
      {
        id: '2',
        scheduledDate: '2023-09-01',
        type: 'voice',
        duration: '0:45',
        title: 'A Special Message',
      },
    ],
    userMood: 'happy',
    partnerMood: 'loving',
    hugStreak: 5,
    lastHugDate: new Date().toISOString(),
  });

  // Load data from AsyncStorage on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('relationshipData');
        if (storedData) {
          setRelationship(JSON.parse(storedData));
        }
      } catch (error) {
        console.error('Error loading relationship data:', error);
      }
    };

    loadData();
  }, []);

  // Save data to AsyncStorage whenever it changes
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('relationshipData', JSON.stringify(relationship));
      } catch (error) {
        console.error('Error saving relationship data:', error);
      }
    };

    saveData();
  }, [relationship]);

  // Function to update goals
  const updateGoal = (goalId, updates) => {
    setRelationship(prev => ({
      ...prev,
      goals: prev.goals.map(goal => 
        goal.id === goalId ? { ...goal, ...updates } : goal
      ),
    }));
  };

  // Function to add a new goal
  const addGoal = (goalText) => {
    const newGoal = {
      id: Date.now().toString(),
      text: goalText,
      completed: false,
    };

    setRelationship(prev => ({
      ...prev,
      goals: [...prev.goals, newGoal],
    }));
  };

  // Function to update love languages
  const updateLoveLanguage = (name, score) => {
    setRelationship(prev => ({
      ...prev,
      loveLanguages: prev.loveLanguages.map(lang => 
        lang.name === name ? { ...lang, score } : lang
      ),
    }));
  };

  // Function to add a diary entry
  const addDiaryEntry = (entry) => {
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      ...entry,
    };

    setRelationship(prev => ({
      ...prev,
      diaryEntries: [newEntry, ...prev.diaryEntries],
    }));
  };

  // Function to schedule a message
  const scheduleMessage = (message) => {
    const newMessage = {
      id: Date.now().toString(),
      ...message,
    };

    setRelationship(prev => ({
      ...prev,
      scheduledMessages: [...prev.scheduledMessages, newMessage],
    }));
  };

  // Function to update user mood
  const updateMood = (mood) => {
    setRelationship(prev => ({
      ...prev,
      userMood: mood,
    }));
  };

  // Function to send a virtual hug
  const sendHug = () => {
    const today = new Date().toISOString().split('T')[0];
    const lastHugDay = new Date(relationship.lastHugDate).toISOString().split('T')[0];
    
    // If last hug was not today, increment streak
    const newStreak = today !== lastHugDay ? relationship.hugStreak + 1 : relationship.hugStreak;
    
    setRelationship(prev => ({
      ...prev,
      hugStreak: newStreak,
      lastHugDate: new Date().toISOString(),
    }));
  };

  return (
    <RelationshipContext.Provider 
      value={{
        relationship,
        updateGoal,
        addGoal,
        updateLoveLanguage,
        addDiaryEntry,
        scheduleMessage,
        updateMood,
        sendHug,
      }}
    >
      {children}
    </RelationshipContext.Provider>
  );
};