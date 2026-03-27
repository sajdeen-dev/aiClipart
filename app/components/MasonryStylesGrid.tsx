import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const COLUMN_GAP = Spacing.lg;
const SIDE_PADDING = Spacing.xxl;
const CARD_WIDTH = (SCREEN_WIDTH - SIDE_PADDING * 2 - COLUMN_GAP) / 2;


const CARD_HEIGHTS: Record<string, number> = {
  cartoon: 160,
  anime: 200,
  '3dclay': 200,
  minimal: 160,
};

interface StyleItem {
  id: string;
  label: string;
  description: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  accentColor: string;
}

const STYLE_ITEMS: StyleItem[] = [
  {
    id: 'cartoon',
    label: 'Cartoon',
    description: 'Bold lines, flat colors.',
    icon: '😊',
    iconBg: '#f0e6ff',
    iconColor: Colors.primary,
    accentColor: Colors.primary,
  },
  {
    id: 'anime',
    label: 'Anime',
    description: 'Vibrant cel-shaded aesthetic.',
    icon: '✨',
    iconBg: '#e0f7f5',
    iconColor: Colors.secondary,
    accentColor: Colors.secondary,
  },
  {
    id: '3dclay',
    label: '3D Clay',
    description: 'Soft shadows, tactile depth.',
    icon: '🧊',
    iconBg: '#fce4e9',
    iconColor: Colors.tertiary,
    accentColor: Colors.tertiary,
  },
  {
    id: 'minimal',
    label: 'Minimal',
    description: 'Clean shapes, minimal palettes.',
    icon: '🎨',
    iconBg: Colors.surfaceContainerHigh,
    iconColor: Colors.onSurface,
    accentColor: Colors.onSurfaceVariant,
  },
];

interface MasonryStylesGridProps {
  onStylePress?: (id: string) => void;
}

const MasonryCard: React.FC<StyleItem & { height: number; onPress?: () => void }> = ({
  id: _id,
  label,
  description,
  icon,
  iconBg,
  iconColor,
  accentColor,
  height,
  onPress,
}) => (
  <TouchableOpacity
    style={[styles.card, { height, width: CARD_WIDTH }]}
    onPress={onPress}
    activeOpacity={0.82}
  >
   
    <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

   
    <View style={[styles.iconBubble, { backgroundColor: iconBg }]}>
      <Text style={[styles.iconText, { color: iconColor }]}>{icon}</Text>
    </View>

   
    <View style={styles.textArea}>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </View>

   
    <View style={styles.arrowHint}>
      <Text style={[styles.arrowText, { color: accentColor }]}>→</Text>
    </View>
  </TouchableOpacity>
);

const MasonryStylesGrid: React.FC<MasonryStylesGridProps> = ({ onStylePress }) => {
  
  const leftCol = [STYLE_ITEMS[0], STYLE_ITEMS[2]];  
  const rightCol = [STYLE_ITEMS[1], STYLE_ITEMS[3]]; 

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Explore Styles</Text>

      <View style={styles.grid}>
       
        <View style={styles.column}>
          {leftCol.map((item) => (
            <MasonryCard
              key={item.id}
              {...item}
              height={CARD_HEIGHTS[item.id]}
              onPress={() => onStylePress?.(item.id)}
            />
          ))}
        </View>

       
        <View style={[styles.column, { marginTop: CARD_HEIGHTS.cartoon / 2 }]}>
          {rightCol.map((item) => (
            <MasonryCard
              key={item.id}
              {...item}
              height={CARD_HEIGHTS[item.id]}
              onPress={() => onStylePress?.(item.id)}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 120,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: Spacing.xxl,
  },
  grid: {
    flexDirection: 'row',
    gap: COLUMN_GAP,
    alignItems: 'flex-start',
  },
  column: {
    gap: COLUMN_GAP,
  },

  
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-start',
    
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  iconBubble: {
    width: 46,
    height: 46,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  iconText: {
    fontSize: 20,
  },
  textArea: {
    flex: 1,
    gap: 4,
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  cardDescription: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  },
  arrowHint: {
    position: 'absolute',
    bottom: Spacing.lg,
    right: Spacing.xl,
  },
  arrowText: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default MasonryStylesGrid;
