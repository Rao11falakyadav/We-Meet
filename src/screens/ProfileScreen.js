import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Image, TouchableOpacity, Animated, Easing } from 'react-native';
import { Text, Card, Title, Paragraph, Button, Avatar, Switch, List } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

const ProfileScreen = () => {
  const [profile, setProfile] = useState({
    name: 'Alex',
    partnerName: 'Jordan',
    anniversary: '2023-01-01',
    profileImage: null, // In a real app, this would be a URI
    partnerImage: null, // In a real app, this would be a URI
  });
  
  // Animation references
  const heartAnim = useRef(new Animated.Value(1)).current;
  const cardRefs = useRef([]);
  const musicAppRefs = useRef([]);

  const [settings, setSettings] = useState({
    notifications: true,
    dailyReminders: true,
    darkMode: false,
    soundEffects: true,
  });

  const toggleSetting = (setting) => {
    Haptics.selectionAsync();
    setSettings({
      ...settings,
      [setting]: !settings[setting],
    });
  };
  
  // Heart pulse animation
  useEffect(() => {
    const pulseHeart = () => {
      Animated.sequence([
        Animated.timing(heartAnim, {
          toValue: 1.2,
          duration: 800,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(heartAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        })
      ]).start(() => pulseHeart());
    };
    
    pulseHeart();
    
    return () => {
      // Cleanup animation when component unmounts
      heartAnim.stopAnimation();
    };
  }, []);
  
  // Initialize card animations
  useEffect(() => {
    // Animate cards with staggered delay
    cardRefs.current.forEach((card, index) => {
      if (card) {
        setTimeout(() => {
          card.fadeInUp(800);
        }, index * 200);
      }
    });
    
    // Animate music app icons with staggered delay
    musicAppRefs.current.forEach((app, index) => {
      if (app) {
        setTimeout(() => {
          app.bounceIn(800);
        }, 1000 + (index * 200));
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
          Profile
        </Animatable.Text>
      </LinearGradient>

      {/* Profile Card */}
      <Animatable.View
        ref={el => cardRefs.current[0] = el}
        animation="fadeIn"
        duration={800}
        useNativeDriver
      >
        <Card style={styles.profileCard}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.cardGradient}
          >
        <View style={styles.profileHeader}>
          <View style={styles.profileInfo}>
            <Title style={styles.profileName}>{profile.name}</Title>
            <Paragraph style={styles.relationshipStatus}>
              In a relationship with {profile.partnerName}
            </Paragraph>
            <View style={styles.anniversaryContainer}>
              <Ionicons name="calendar" size={16} color="#FF4B91" />
              <Text style={styles.anniversaryText}>Anniversary: {profile.anniversary}</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.profileImageContainer}>
            {profile.profileImage ? (
              <Image source={{ uri: profile.profileImage }} style={styles.profileImage} />
            ) : (
              <Avatar.Text size={80} label={profile.name[0]} style={styles.avatar} />
            )}
            <View style={styles.editIconContainer}>
              <Ionicons name="camera" size={16} color="white" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.coupleContainer}>
          <View style={styles.partnerContainer}>
            <Text style={styles.partnerLabel}>You</Text>
            {profile.profileImage ? (
              <Image source={{ uri: profile.profileImage }} style={styles.partnerImage} />
            ) : (
              <Avatar.Text size={60} label={profile.name[0]} style={styles.partnerAvatar} />
            )}
          </View>
          
          <View style={styles.heartContainer}>
            <Animated.View style={{
              transform: [{ scale: heartAnim }]
            }}>
              <Ionicons name="heart" size={40} color="#FF4B91" />
            </Animated.View>
          </View>
          
          <View style={styles.partnerContainer}>
            <Text style={styles.partnerLabel}>Partner</Text>
            {profile.partnerImage ? (
              <Image source={{ uri: profile.partnerImage }} style={styles.partnerImage} />
            ) : (
              <Avatar.Text size={60} label={profile.partnerName[0]} style={styles.partnerAvatar} />
            )}
          </View>
        </View>

            <Button 
              mode="contained" 
              style={styles.editButton}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                console.log('Edit profile');
              }}
            >
              Edit Profile
            </Button>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Settings Section */}
      <Animatable.View
        ref={el => cardRefs.current[1] = el}
        animation="fadeIn"
        duration={800}
        useNativeDriver
      >
        <Card style={styles.settingsCard}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.cardGradient}
          >
        <Card.Content>
          <Title style={styles.settingsTitle}>Settings</Title>
          
          <List.Item
            title="Notifications"
            description="Receive app notifications"
            left={props => <List.Icon {...props} icon="bell" color="#FF4B91" />}
            right={props => (
              <Switch
                value={settings.notifications}
                onValueChange={() => toggleSetting('notifications')}
                color="#FF4B91"
              />
            )}
          />
          
          <List.Item
            title="Daily Reminders"
            description="Get daily relationship reminders"
            left={props => <List.Icon {...props} icon="calendar" color="#FF4B91" />}
            right={props => (
              <Switch
                value={settings.dailyReminders}
                onValueChange={() => toggleSetting('dailyReminders')}
                color="#FF4B91"
              />
            )}
          />
          
          <List.Item
            title="Dark Mode"
            description="Switch to dark theme"
            left={props => <List.Icon {...props} icon="moon" color="#FF4B91" />}
            right={props => (
              <Switch
                value={settings.darkMode}
                onValueChange={() => toggleSetting('darkMode')}
                color="#FF4B91"
              />
            )}
          />
          
          <List.Item
            title="Sound Effects"
            description="Enable sound effects"
            left={props => <List.Icon {...props} icon="volume-high" color="#FF4B91" />}
            right={props => (
              <Switch
                value={settings.soundEffects}
                onValueChange={() => toggleSetting('soundEffects')}
                color="#FF4B91"
              />
            )}
          />
          </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* App Info Section */}
      <Animatable.View
        ref={el => cardRefs.current[2] = el}
        animation="fadeIn"
        duration={800}
        useNativeDriver
      >
        <Card style={styles.infoCard}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.cardGradient}
          >
        <Card.Content>
          <Title style={styles.infoTitle}>App Information</Title>
          
          <List.Item
            title="Privacy Policy"
            left={props => <List.Icon {...props} icon="shield" color="#5272F2" />}
            onPress={() => console.log('Open privacy policy')}
          />
          
          <List.Item
            title="Terms of Service"
            left={props => <List.Icon {...props} icon="file-document" color="#5272F2" />}
            onPress={() => console.log('Open terms of service')}
          />
          
          <List.Item
            title="Help & Support"
            left={props => <List.Icon {...props} icon="help-circle" color="#5272F2" />}
            onPress={() => console.log('Open help & support')}
          />
          
          <List.Item
            title="About We-Meet"
            description="Version 1.0.0"
            left={props => <List.Icon {...props} icon="information" color="#5272F2" />}
            onPress={() => console.log('Open about page')}
          />
          </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      {/* Connect Music Apps Section */}
      <Animatable.View
        ref={el => cardRefs.current[3] = el}
        animation="fadeIn"
        duration={800}
        useNativeDriver
      >
        <Card style={styles.musicCard}>
          <LinearGradient
            colors={['#FFF', '#FFF0F5']}
            style={styles.cardGradient}
          >
        <Card.Content>
          <Title style={styles.musicTitle}>Connect Music Apps</Title>
          <Paragraph style={styles.musicDescription}>
            Connect your favorite music apps to share songs with your partner
          </Paragraph>
          
          <View style={styles.musicApps}>
            <Animatable.View
              ref={el => musicAppRefs.current[0] = el}
              useNativeDriver
            >
              <TouchableOpacity 
                style={styles.musicApp}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Animatable.View 
                  animation="pulse" 
                  iterationCount="infinite" 
                  duration={3000}
                  style={[styles.musicAppIcon, { backgroundColor: '#1DB954' }]}
                >
                  <Ionicons name="musical-notes" size={24} color="white" />
                </Animatable.View>
                <Text style={styles.musicAppName}>Spotify</Text>
              </TouchableOpacity>
            </Animatable.View>
            
            <Animatable.View
              ref={el => musicAppRefs.current[1] = el}
              useNativeDriver
            >
              <TouchableOpacity 
                style={styles.musicApp}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Animatable.View 
                  animation="pulse" 
                  iterationCount="infinite" 
                  duration={3000}
                  delay={500}
                  style={[styles.musicAppIcon, { backgroundColor: '#FF2D55' }]}
                >
                  <Ionicons name="musical-notes" size={24} color="white" />
                </Animatable.View>
                <Text style={styles.musicAppName}>Apple Music</Text>
              </TouchableOpacity>
            </Animatable.View>
            
            <Animatable.View
              ref={el => musicAppRefs.current[2] = el}
              useNativeDriver
            >
              <TouchableOpacity 
                style={styles.musicApp}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <Animatable.View 
                  animation="pulse" 
                  iterationCount="infinite" 
                  duration={3000}
                  delay={1000}
                  style={[styles.musicAppIcon, { backgroundColor: '#3369E8' }]}
                >
                  <Ionicons name="musical-notes" size={24} color="white" />
                </Animatable.View>
                <Text style={styles.musicAppName}>JioSaavn</Text>
              </TouchableOpacity>
            </Animatable.View>
          </View>
          </Card.Content>
          </LinearGradient>
        </Card>
      </Animatable.View>

      <Animatable.View
        animation="fadeIn"
        delay={1200}
        duration={800}
        useNativeDriver
      >
        <Button 
          mode="outlined" 
          style={styles.logoutButton}
          onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            console.log('Logout');
          }}
        >
          Log Out
        </Button>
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
  profileCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  cardGradient: {
    borderRadius: 12,
    padding: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  relationshipStatus: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  anniversaryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  anniversaryText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#666',
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatar: {
    backgroundColor: '#FF4B91',
  },
  editIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FF4B91',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coupleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 16,
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 16,
  },
  partnerContainer: {
    alignItems: 'center',
  },
  partnerLabel: {
    fontSize: 14,
    marginBottom: 8,
    color: '#666',
  },
  partnerImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  partnerAvatar: {
    backgroundColor: '#FF4B91',
  },
  heartContainer: {
    backgroundColor: 'white',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  editButton: {
    backgroundColor: '#FF4B91',
  },
  settingsCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  settingsTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  infoCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  infoTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  musicCard: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  musicTitle: {
    fontSize: 20,
    marginBottom: 8,
  },
  musicDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  musicApps: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 8,
  },
  musicApp: {
    alignItems: 'center',
  },
  musicAppIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  musicAppName: {
    fontSize: 12,
  },
  logoutButton: {
    marginHorizontal: 16,
    marginTop: 24,
    borderColor: '#FF4B91',
    borderWidth: 2,
  },
  footer: {
    height: 24,
  },
});

export default ProfileScreen;