import { useRef } from 'react';
import * as Haptics from 'expo-haptics';

/**
 * Custom hook for handling animations and haptic feedback
 * @returns {Object} Animation and haptic feedback utility functions
 */
const useAnimations = () => {
  // References to animation components
  const animationRefs = useRef({});

  /**
   * Trigger haptic feedback based on type
   * @param {string} type - Type of haptic feedback ('light', 'medium', 'heavy', 'success', 'warning', 'error')
   */
  const triggerHaptic = (type = 'light') => {
    switch (type) {
      case 'light':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'medium':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case 'heavy':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        break;
      case 'success':
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case 'warning':
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        break;
      case 'error':
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        break;
      default:
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  /**
   * Register an animation reference
   * @param {string} key - Unique identifier for the animation
   * @param {Object} ref - Reference to the animation component
   */
  const registerAnimation = (key, ref) => {
    if (ref) {
      animationRefs.current[key] = ref;
    }
  };

  /**
   * Play an animation with optional haptic feedback
   * @param {string} key - Identifier of the animation to play
   * @param {string} animationName - Name of the animation to play
   * @param {Object} options - Animation options
   * @param {string} hapticType - Type of haptic feedback to trigger
   */
  const playAnimation = (key, animationName, options = {}, hapticType = null) => {
    const ref = animationRefs.current[key];
    if (ref && ref.animate) {
      ref.animate(animationName, options);
      if (hapticType) {
        triggerHaptic(hapticType);
      }
    }
  };

  /**
   * Shake animation with haptic feedback - useful for errors
   * @param {string} key - Identifier of the animation to shake
   */
  const shakeAnimation = (key) => {
    playAnimation(key, 'shake', { duration: 500 }, 'error');
  };

  /**
   * Bounce animation with haptic feedback - useful for success
   * @param {string} key - Identifier of the animation to bounce
   */
  const bounceAnimation = (key) => {
    playAnimation(key, 'bounce', { duration: 800 }, 'success');
  };

  /**
   * Pulse animation - useful for highlighting
   * @param {string} key - Identifier of the animation to pulse
   */
  const pulseAnimation = (key) => {
    playAnimation(key, 'pulse', { duration: 500 }, 'light');
  };

  return {
    registerAnimation,
    playAnimation,
    triggerHaptic,
    shakeAnimation,
    bounceAnimation,
    pulseAnimation,
  };
};

export default useAnimations;