import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import StyleCard, { StyleCardData } from './StyleCard';
import { Colors, Spacing } from '../theme';

const STYLE_ITEMS: StyleCardData[] = [
  {
    id: 'cartoon',
    label: 'Cartoon',
    description: 'Bold lines, flat colors.',
    icon: '😊',
    iconColor: Colors.primary,
    offsetTop: 0,
  },
  {
    id: 'anime',
    label: 'Anime',
    description: 'Vibrant cel-shaded aesthetic.',
    icon: '✨',
    iconColor: Colors.secondary,
    offsetTop: 24,   // stagger down
  },
  {
    id: '3dclay',
    label: '3D Clay',
    description: 'Soft shadows, tactile depth.',
    icon: '🧊',
    iconColor: Colors.tertiary,
    offsetTop: -24,  // stagger up (bento trick)
  },
  {
    id: 'minimal',
    label: 'Minimal',
    description: 'Clean shapes, minimal palettes.',
    icon: '🎨',
    iconColor: Colors.onSurface,
    offsetTop: 0,
  },
];

interface StylesGridProps {
  onStylePress?: (id: string) => void;
}

const StylesGrid: React.FC<StylesGridProps> = ({ onStylePress }) => {
  const leftColumn = [STYLE_ITEMS[0], STYLE_ITEMS[2]];
  const rightColumn = [STYLE_ITEMS[1], STYLE_ITEMS[3]];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Explore Styles</Text>

      <View style={styles.grid}>
        {/* Left column */}
        <View style={styles.column}>
          {leftColumn.map((item) => (
            <StyleCard key={item.id} {...item} onPress={onStylePress} />
          ))}
        </View>

        {/* Right column — offset down by 24 for bento stagger */}
        <View style={[styles.column, { marginTop: 24 }]}>
          {rightColumn.map((item) => (
            <StyleCard key={item.id} {...item} onPress={onStylePress} />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 120, // space above bottom nav
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: Spacing.xxl,
  },
  grid: {
    flexDirection: 'row',
    gap: Spacing.lg,
    alignItems: 'flex-start',
  },
  column: {
    flex: 1,
    gap: Spacing.lg,
  },
});

export default StylesGrid;
