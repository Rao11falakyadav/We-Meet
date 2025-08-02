import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, Dimensions } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { Text, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

/**
 * Animated modal component with customizable content and animations
 */
const AnimatedModal = ({
  visible,
  onClose,
  title,
  children,
  buttons = [],
  icon,
  iconColor = '#FF4B91',
  animationType = 'zoomIn',
  closeOnBackdropPress = true,
}) => {
  const handleBackdropPress = () => {
    if (closeOnBackdropPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onClose();
    }
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={handleBackdropPress}
      >
        <Animatable.View
          animation={visible ? animationType : 'zoomOut'}
          duration={300}
          style={styles.modalContainer}
          // Prevent touches on the modal from closing it
          onStartShouldSetResponder={() => true}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onClose();
            }}
          >
            <Ionicons name="close" size={24} color="#888" />
          </TouchableOpacity>

          {/* Modal header with icon */}
          <View style={styles.header}>
            {icon && (
              <Animatable.View
                animation="pulse"
                iterationCount="infinite"
                duration={2000}
                style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}
              >
                <Ionicons name={icon} size={30} color={iconColor} />
              </Animatable.View>
            )}
            {title && <Text style={styles.title}>{title}</Text>}
          </View>

          {/* Modal content */}
          <View style={styles.content}>{children}</View>

          {/* Modal buttons */}
          {buttons.length > 0 && (
            <View style={styles.buttonContainer}>
              {buttons.map((button, index) => (
                <Button
                  key={index}
                  mode={button.primary ? 'contained' : 'outlined'}
                  onPress={() => {
                    Haptics.impactAsync(
                      button.primary
                        ? Haptics.ImpactFeedbackStyle.Medium
                        : Haptics.ImpactFeedbackStyle.Light
                    );
                    button.onPress();
                  }}
                  style={[
                    styles.button,
                    index < buttons.length - 1 && styles.buttonMargin,
                    button.style,
                  ]}
                  labelStyle={button.primary ? styles.primaryButtonLabel : {}}
                >
                  {button.label}
                </Button>
              ))}
            </View>
          )}
        </Animatable.View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.85,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    padding: 5,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  content: {
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    flex: 1,
  },
  buttonMargin: {
    marginRight: 10,
  },
  primaryButtonLabel: {
    color: 'white',
  },
});

export default AnimatedModal;