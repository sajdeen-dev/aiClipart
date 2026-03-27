import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface HeroContentProps {
  onGetStarted?: () => void;
  onUploadImage?: () => void;
}

const HeroContent: React.FC<HeroContentProps> = ({
  onGetStarted,
  onUploadImage,
}) => {
  return (
    <View style={styles.container}>
      
      <Text style={styles.headline}>
        Transform Your World into{' '}
        <Text style={styles.headlineAccent}>Art.</Text>
      </Text>

      
      <Text style={styles.subtitle}>
        Turn your everyday photos into professional vector-style clipart in
        seconds. Powered by the most advanced creative engine.
      </Text>

      
      <View style={styles.ctaContainer}>
        
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onGetStarted}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </TouchableOpacity>

    
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xxxl,
  },

  headline: {
    fontSize: 42,
    fontWeight: '800',
    color: Colors.onSurface,
    lineHeight: 46,
    letterSpacing: -1,
    marginBottom: Spacing.lg,
  },
  headlineAccent: {
    color: Colors.primary,
    fontStyle: 'italic',
  },

  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.onSurfaceVariant,
    lineHeight: 25,
    marginBottom: Spacing.xxxl,
  },

  ctaContainer: {
    gap: Spacing.md,
  },

  // ── Get Started ───────────────────────────────────
  primaryButton: {
    width: '100%',
    paddingVertical: 20,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
  },
  primaryButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.onPrimary,
    letterSpacing: 0.2,
  },

  secondaryButton: {
    width: '100%',
    paddingVertical: 20,
    borderRadius: Radius.full,
    backgroundColor: Colors.secondaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  secondaryButtonIcon: {
    fontSize: 16,
    color: Colors.onSecondaryContainer,
  },
  secondaryButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.onSecondaryContainer,
    letterSpacing: 0.2,
  },
});

export default HeroContent;
