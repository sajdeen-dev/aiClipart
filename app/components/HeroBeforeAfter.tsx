import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CONTENT_WIDTH = SCREEN_WIDTH - Spacing.xxl * 2;

interface HeroBeforeAfterProps {
  originalUri?: string;
  generatedUri?: string;
}

const HeroBeforeAfter: React.FC<HeroBeforeAfterProps> = ({
  originalUri,
  generatedUri,
}) => {
  const originalHeight = (CONTENT_WIDTH * 3) / 4; // 4:3 ratio
  const resultSize = CONTENT_WIDTH * 0.72;         // 72% width, square

  return (
    <View style={[styles.container, { height: originalHeight + resultSize * 0.35 }]}>
     
      <View style={[styles.originalWrapper, { height: originalHeight }]}>
        {originalUri ? (
          <Image
            source={{ uri: originalUri }}
            style={styles.originalImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.originalImage, styles.placeholder]} />
        )}

       
        <View style={styles.originalBadge}>
          <Text style={styles.originalBadgeText}>ORIGINAL PHOTO</Text>
        </View>
      </View>

     
      <View
        style={[
          styles.resultWrapper,
          { width: resultSize, height: resultSize },
        ]}
      >
        {generatedUri ? (
          <Image
            source={{ uri: generatedUri }}
            style={styles.resultImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.resultImage, styles.placeholder]} />
        )}

       
        <View style={styles.aiBadge}>
          <Text style={styles.aiBadgeIcon}>✦</Text>
          <Text style={styles.aiBadgeText}>AI GENERATED</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xxl,
    position: 'relative',
  },

  originalWrapper: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  originalImage: {
    width: '100%',
    height: '100%',
  },
  originalBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: 'rgba(245,246,247,0.72)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  originalBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
  },

  resultWrapper: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    elevation: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    borderWidth: 6,
    borderColor: Colors.surface,
    backgroundColor: Colors.surfaceContainerLowest,
  },
  resultImage: {
    width: '100%',
    height: '100%',
  },
  aiBadge: {
    position: 'absolute',
    bottom: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  aiBadgeIcon: {
    fontSize: 10,
    color: Colors.white,
  },
  aiBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.white,
    textTransform: 'uppercase',
  },

  placeholder: {
    backgroundColor: Colors.surfaceContainer,
  },
});

export default HeroBeforeAfter;
