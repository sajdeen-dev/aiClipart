import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing } from '../theme';

const UploadHeroHeader: React.FC = () => (
  <View style={styles.container}>
    
    <Text style={styles.stepLabel}>STEP 01</Text>

    
    <Text style={styles.headline}>
      Bring your vision{'\n'}
      <Text style={styles.headlineAccent}>to life.</Text>
    </Text>

    
    <Text style={styles.subtitle}>
      Upload a clear portrait to begin the generative transformation process.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xxxl,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  headline: {
    fontSize: 38,
    fontWeight: '800',
    color: Colors.onSurface,
    lineHeight: 44,
    letterSpacing: -1,
    marginBottom: Spacing.lg,
  },
  headlineAccent: {
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.onSurfaceVariant,
    lineHeight: 24,
    maxWidth: 300,
  },
});

export default UploadHeroHeader;
