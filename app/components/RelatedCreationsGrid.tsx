import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDE_PAD = Spacing.xxl * 2;
const GRID_GAP = Spacing.lg;
const CELL_SIZE = (SCREEN_WIDTH - SIDE_PAD - GRID_GAP) / 2;

export interface RelatedItem {
  id: string;
  imageUri: string;
  alt?: string;
}

interface RelatedCreationsGridProps {
  items: RelatedItem[];
  onItemPress?: (id: string) => void;
  title?: string;
}

const RelatedCreationsGrid: React.FC<RelatedCreationsGridProps> = ({
  items,
  onItemPress,
  title = 'Your styles',
}) => {
  const rows: RelatedItem[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    rows.push(items.slice(i, i + 2));
  }

  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.grid}>
        {rows.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {row.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.cell}
                onPress={() => onItemPress?.(item.id)}
                activeOpacity={0.88}
              >
                <Image
                  source={{ uri: item.imageUri }}
                  style={styles.cellImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
            {row.length === 1 && <View style={[styles.cell, styles.cellEmpty]} />}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginTop: Spacing.xxxl + Spacing.xl,
    marginBottom: Spacing.xxxl,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.onSurface,
    letterSpacing: -0.3,
    marginBottom: Spacing.xxl,
  },
  grid: {
    gap: GRID_GAP,
  },
  row: {
    flexDirection: 'row',
    gap: GRID_GAP,
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: Radius.md,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerHigh,
  },
  cellEmpty: {
    backgroundColor: 'transparent',
  },
  cellImage: {
    width: '100%',
    height: '100%',
  },
});

export default RelatedCreationsGrid;
