import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, FlatList, Animated, Easing } from 'react-native';
import { Text, Card, Title, Paragraph, Button, FAB, Dialog, Portal, TextInput } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

const DiaryScreen = () => {
  const [recordingDialogVisible, setRecordingDialogVisible] = useState(false);
  const [messageDialogVisible, setMessageDialogVisible] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('');
  const [messageText, setMessageText] = useState('');
  const [activeTab, setActiveTab] = useState('diary'); // 'diary' or 'messages'
  
  // Animation references
  const diaryRefs = useRef([]);
  const messageRefs = useRef([]);
  const recordingAnimation = useRef(new Animated.Value(1)).current;
  const fabAnim = useRef(null);
  
  // Pulse animation for recording indicator
  useEffect(() => {
    if (isRecording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(recordingAnimation, {
            toValue: 1.3,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(recordingAnimation, {
            toValue: 1,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          })
        ])
      ).start();
    } else {
      recordingAnimation.setValue(1);
    }
  }, [isRecording]);

  // Sample diary entries
  const [diaryEntries, setDiaryEntries] = useState([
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
    {
      id: '3',
      type: 'voice',
      date: '2023-07-05',
      duration: '2:10',
      title: 'Thoughts About Us',
    },
  ]);

  // Sample scheduled messages
  const [scheduledMessages, setScheduledMessages] = useState([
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
  ]);

  const startRecording = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsRecording(true);
    // In a real app, this would use expo-av to start recording
    console.log('Start recording');
  };

  const stopRecording = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsRecording(false);
    // In a real app, this would stop the recording and save the file
    console.log('Stop recording');
    setRecordingDialogVisible(false);
    
    // Add a new entry to the diary
    const newEntry = {
      id: String(diaryEntries.length + 1),
      type: 'voice',
      date: new Date().toISOString().split('T')[0],
      duration: '0:30', // This would be the actual duration in a real app
      title: 'New Voice Entry',
    };
    
    setDiaryEntries([newEntry, ...diaryEntries]);
  };

  const scheduleMessage = () => {
    if (messageText && scheduledDate) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      // Add a new scheduled message
      const newMessage = {
        id: String(scheduledMessages.length + 1),
        content: messageText,
        scheduledDate: scheduledDate,
        type: 'text',
      };
      
      setScheduledMessages([...scheduledMessages, newMessage]);
      setMessageText('');
      setScheduledDate('');
      setMessageDialogVisible(false);
    }
  };
  
  // Initialize animations
  useEffect(() => {
    // Animate diary entries with staggered delay
    diaryRefs.current.forEach((entry, index) => {
      if (entry) {
        setTimeout(() => {
          entry.fadeInUp(800);
        }, index * 200);
      }
    });
    
    // Animate scheduled messages with staggered delay
    messageRefs.current.forEach((message, index) => {
      if (message) {
        setTimeout(() => {
          message.fadeInUp(800);
        }, index * 200);
      }
    });
    
    // Animate FAB
    if (fabAnim.current) {
      setTimeout(() => {
        fabAnim.current.bounceIn(1000);
      }, 500);
    }
  }, []);

  const renderDiaryItem = ({ item, index }) => (
    <Animatable.View
      ref={el => diaryRefs.current[index] = el}
      useNativeDriver
    >
      <Card style={styles.entryCard}>
        <LinearGradient
          colors={['#FFF', '#FFF0F5']}
          style={styles.cardGradient}
        >
          <Card.Content>
            <View style={styles.entryHeader}>
              <Title style={styles.entryTitle}>{item.title}</Title>
              <Text style={styles.entryDate}>{item.date}</Text>
            </View>
            
            {item.type === 'voice' ? (
              <View style={styles.voiceEntry}>
                <Animatable.View animation="pulse" iterationCount="infinite" duration={2000}>
                  <Ionicons name="mic" size={24} color="#FF4B91" />
                </Animatable.View>
                <Text style={styles.voiceDuration}>{item.duration}</Text>
                <TouchableOpacity 
                  style={styles.playButton}
                  onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                >
                  <Ionicons name="play" size={20} color="white" />
                </TouchableOpacity>
              </View>
            ) : (
              <Paragraph style={styles.textEntry}>{item.content}</Paragraph>
            )}
          </Card.Content>
        </LinearGradient>
      </Card>
    </Animatable.View>
  );

  const renderScheduledItem = ({ item, index }) => (
    <Animatable.View
      ref={el => messageRefs.current[index] = el}
      useNativeDriver
    >
      <Card style={styles.messageCard}>
        <LinearGradient
          colors={['#FFF0F5', '#FFE5EC']}
          style={styles.cardGradient}
        >
          <Card.Content>
            <View style={styles.messageHeader}>
              <Animatable.View animation="swing" iterationCount="infinite" duration={3000} delay={index * 300}>
                <Ionicons name="mail" size={20} color="#FF4B91" />
              </Animatable.View>
              <Text style={styles.scheduledDate}>Scheduled for: {item.scheduledDate}</Text>
            </View>
            
            {item.type === 'voice' ? (
              <View style={styles.voiceMessage}>
                <Text style={styles.messageTitle}>{item.title}</Text>
                <View style={styles.voiceControls}>
                  <Text style={styles.voiceDuration}>{item.duration}</Text>
                  <TouchableOpacity 
                    style={styles.playButton}
                    onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                  >
                    <Ionicons name="play" size={20} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <Paragraph style={styles.messageContent}>{item.content}</Paragraph>
            )}
          </Card.Content>
        </LinearGradient>
      </Card>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FF4B91', '#FF8FB1']}
        style={styles.header}
      >
        <Animatable.Text 
          animation="fadeIn" 
          duration={1000} 
          style={styles.headerText}
        >
          Love Diary
        </Animatable.Text>
      </LinearGradient>

      <ScrollView style={styles.scrollView}>
        <Animatable.View 
          animation="fadeInDown" 
          duration={800} 
          style={styles.tabContainer}
        >
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'diary' && styles.activeTab]}
            onPress={() => {
              Haptics.selectionAsync();
              setActiveTab('diary');
            }}
          >
            <Text style={activeTab === 'diary' ? styles.activeTabText : styles.tabText}>Diary Entries</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'messages' && styles.activeTab]}
            onPress={() => {
              Haptics.selectionAsync();
              setActiveTab('messages');
            }}
          >
            <Text style={activeTab === 'messages' ? styles.activeTabText : styles.tabText}>Scheduled Messages</Text>
          </TouchableOpacity>
        </Animatable.View>

        {activeTab === 'diary' ? (
          <>
            <Animatable.View 
              animation="fadeIn" 
              duration={800} 
              style={styles.sectionHeader}
            >
              <Title style={styles.sectionTitle}>Your Love Diary</Title>
              <Text style={styles.sectionSubtitle}>Capture your special moments together</Text>
            </Animatable.View>

            <FlatList
              data={diaryEntries}
              renderItem={renderDiaryItem}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </>
        ) : (
          <>
            <Animatable.View 
              animation="fadeIn" 
              duration={800} 
              style={styles.sectionHeader}
            >
              <Title style={styles.sectionTitle}>Message in a Bottle</Title>
              <Text style={styles.sectionSubtitle}>Schedule messages for your partner to discover later</Text>
            </Animatable.View>

            <FlatList
              data={scheduledMessages}
              renderItem={renderScheduledItem}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </>
        )}

        <View style={styles.footer} />
      </ScrollView>

      <Animatable.View ref={fabAnim}>
        <FAB
          style={styles.fab}
          icon="plus"
          color="white"
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setRecordingDialogVisible(true);
          }}
        />
      </Animatable.View>

      {/* Recording Dialog */}
      <Portal>
        <Dialog visible={recordingDialogVisible} onDismiss={() => setRecordingDialogVisible(false)} style={styles.dialog}>
          <Dialog.Title>Create New Entry</Dialog.Title>
          <Dialog.Content>
            <View style={styles.dialogOptions}>
              <TouchableOpacity 
                style={styles.dialogOption}
                onPress={() => {
                  setRecordingDialogVisible(false);
                  setMessageDialogVisible(true);
                }}
              >
                <View style={[styles.optionIcon, { backgroundColor: '#5272F2' }]}>
                  <Ionicons name="create" size={24} color="white" />
                </View>
                <Text style={styles.optionText}>Text Entry</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.dialogOption}
                onPress={startRecording}
              >
                <View style={[styles.optionIcon, { backgroundColor: '#FF4B91' }]}>
                  <Ionicons name="mic" size={24} color="white" />
                </View>
                <Text style={styles.optionText}>Voice Entry</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.dialogOption}
                onPress={() => {
                  setRecordingDialogVisible(false);
                  setMessageDialogVisible(true);
                }}
              >
                <View style={[styles.optionIcon, { backgroundColor: '#FFB26B' }]}>
                  <Ionicons name="mail" size={24} color="white" />
                </View>
                <Text style={styles.optionText}>Schedule Message</Text>
              </TouchableOpacity>
            </View>

            {isRecording && (
              <Animatable.View 
                animation="fadeIn" 
                duration={500} 
                style={styles.recordingContainer}
              >
                <Text style={styles.recordingText}>Recording...</Text>
                <View style={styles.recordingAnimation}>
                  <Animated.View 
                    style={[
                      styles.recordingDot,
                      { transform: [{ scale: recordingAnimation }] }
                    ]} 
                  />
                </View>
                <Button 
                  mode="contained" 
                  style={styles.stopButton}
                  onPress={stopRecording}
                >
                  Stop Recording
                </Button>
              </Animatable.View>
            )}
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setRecordingDialogVisible(false)}>Cancel</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Message Dialog */}
      <Portal>
        <Dialog visible={messageDialogVisible} onDismiss={() => setMessageDialogVisible(false)} style={styles.dialog}>
          <Dialog.Title>Schedule a Message</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Your Message"
              value={messageText}
              onChangeText={text => setMessageText(text)}
              multiline
              numberOfLines={4}
              style={styles.messageInput}
            />
            <TextInput
              label="Scheduled Date (YYYY-MM-DD)"
              value={scheduledDate}
              onChangeText={date => setScheduledDate(date)}
              style={styles.dateInput}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setMessageDialogVisible(false)}>Cancel</Button>
            <Button onPress={scheduleMessage} disabled={!messageText || !scheduledDate}>Schedule</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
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
  scrollView: {
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#FF4B91',
  },
  tabText: {
    color: '#666',
  },
  activeTabText: {
    color: 'white',
    fontWeight: 'bold',
  },
  sectionHeader: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  entryCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  cardGradient: {
    borderRadius: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  entryTitle: {
    fontSize: 18,
  },
  entryDate: {
    fontSize: 14,
    color: '#666',
  },
  voiceEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
  },
  voiceDuration: {
    marginLeft: 8,
    flex: 1,
    color: '#666',
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FF4B91',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textEntry: {
    fontSize: 16,
    lineHeight: 24,
  },
  messageCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  scheduledDate: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  messageContent: {
    fontSize: 16,
    fontStyle: 'italic',
  },
  voiceMessage: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
  },
  voiceControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#FF4B91',
  },
  dialog: {
    borderRadius: 12,
  },
  dialogOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 16,
  },
  dialogOption: {
    alignItems: 'center',
    width: 80,
  },
  optionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  optionText: {
    fontSize: 14,
  },
  recordingContainer: {
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
  },
  recordingText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  recordingAnimation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  recordingDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FF4B91',
  },
  stopButton: {
    backgroundColor: '#FF4B91',
  },
  messageInput: {
    marginBottom: 16,
  },
  dateInput: {
    marginBottom: 8,
  },
  footer: {
    height: 80,
  },
});

export default DiaryScreen;