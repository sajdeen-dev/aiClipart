import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import GenerationCard, { GenerationCardData } from './GenerationCard';
import { Colors, Radius, Spacing } from '../theme';

interface ActiveGenerationsGridProps {
  cards: GenerationCardData[];
}

/* ── Pulsing dot ──────────────────────────────── */
const PulseDot: React.FC = () => {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1.5,
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.4,
            duration: 700,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1,
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 700,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, [scale, opacity]);

  return (
    <Animated.View
      style={[
        styles.pulseDot,
        { transform: [{ scale }], opacity },
      ]}
    />
  );
};

const ActiveGenerationsGrid: React.FC<ActiveGenerationsGridProps> = ({ cards }) => {
  if (cards.length === 0) {
    return null;
  }

  // Split cards into 2-col rows
  const rows: GenerationCardData[][] = [];
  for (let i = 0; i < cards.length; i += 2) {
    rows.push(cards.slice(i, i + 2));
  }

  return (
    <View style={styles.section}>
      {/* Section header */}
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Active Generations</Text>

        {/* AI Processing badge */}
        <View style={styles.processingBadge}>
          <PulseDot />
          <Text style={styles.processingText}>AI Processing</Text>
        </View>
      </View>

      {/* 2-col grid */}
      <View style={styles.grid}>
        {rows.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {row.map((card) => (
              <View key={card.id} style={styles.cellWrapper}>
                <GenerationCard {...card} />
              </View>
            ))}
            {/* Fill empty cell if odd count */}
            {row.length === 1 && <View style={styles.cellWrapper} />}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.xxxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xxl,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.onSurface,
    letterSpacing: -0.3,
    flex: 1,
    flexWrap: 'wrap',
  },

  // AI Processing badge
  processingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: `${Colors.secondaryContainer}55`,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.secondary,
  },
  processingText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.onSecondaryContainer,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },

  // Grid
  grid: {
    gap: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  cellWrapper: {
    flex: 1,
  },
});

export default ActiveGenerationsGrid;
