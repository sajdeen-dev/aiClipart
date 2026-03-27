import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

export type GenerationStatus =
  | 'processing'
  | 'finalizing'
  | 'skeleton'
  | 'done'
  | 'error';

export interface GenerationCardData {
  id: string;
  label?: string;
  status: GenerationStatus;
  progress?: number;   // 0–100 for finalizing
  imageUri?: string;   // shown when status === 'done'
}

interface GenerationCardProps extends GenerationCardData {}


const SkeletonCard: React.FC = () => {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();
  }, [shimmer]);

  const bg = shimmer.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [
      Colors.surfaceContainerLow,
      Colors.surfaceContainer,
      Colors.surfaceContainerLow,
    ],
  });

  return <Animated.View style={[styles.card, { backgroundColor: bg }]} />;
};


const SpinnerRing: React.FC = () => {
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [rotate]);

  const spin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={[styles.spinnerRing, { transform: [{ rotate: spin }] }]}
    />
  );
};


const GenerationCard: React.FC<GenerationCardProps> = ({
  label,
  status,
  progress = 0,
  imageUri,
}) => {
  if (status === 'skeleton') return <SkeletonCard />;

  return (
    <View style={styles.card}>
     
      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          style={[
            styles.bgImage,
            status === 'finalizing' && styles.bgImageFaded,
          ]}
          resizeMode="cover"
        />
      )}

     
      {status === 'processing' && (
        <View style={styles.shimmerTint} />
      )}

     
      <View style={styles.overlay}>
        {status === 'processing' && (
          <>
            <SpinnerRing />
            <Text style={[styles.cardLabel, { color: Colors.primary }]}>
              {label}
            </Text>
            <Text style={styles.statusText}>Processing...</Text>
          </>
        )}

        {status === 'finalizing' && (
          <>
           
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${Math.min(100, progress)}%` },
                ]}
              />
            </View>
            <Text style={[styles.cardLabel, { color: Colors.secondary }]}>
              {label}
            </Text>
            <Text style={styles.statusText}>Finalizing...</Text>
          </>
        )}

        {status === 'done' && imageUri && (
          <Image
            source={{ uri: imageUri }}
            style={styles.doneImage}
            resizeMode="cover"
          />
        )}

        {status === 'error' && (
          <>
            <Text style={styles.errorTitle}>Couldn't finish</Text>
            <Text style={styles.errorHint}>Try again with a smaller photo</Text>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerLow,
    position: 'relative',
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
  },
  bgImageFaded: {
    opacity: 0.3,
  },
  shimmerTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.surfaceContainerLow,
    opacity: 0.6,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    gap: Spacing.sm,
  },

  // Spinner
  spinnerRing: {
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    borderWidth: 4,
    borderColor: `${Colors.primary}33`,
    borderTopColor: Colors.primary,
    marginBottom: Spacing.sm,
  },

  // Progress bar
  progressTrack: {
    width: 120,
    height: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainer,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: Radius.full,
    backgroundColor: Colors.secondary,
  },

  cardLabel: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
  },

  doneImage: {
    ...StyleSheet.absoluteFillObject,
  },

  errorTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.onSurface,
    textAlign: 'center',
  },
  errorHint: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
  },
});

export default GenerationCard;
