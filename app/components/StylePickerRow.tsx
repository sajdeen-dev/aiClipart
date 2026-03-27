import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

const CARD_WIDTH = 136;
const CARD_HEIGHT = CARD_WIDTH * (4 / 3); // 3:4 ratio

export interface StyleItem {
  id: string;
  label: string;
  imageUri: string;
}

interface StylePickerRowProps {
  styles_data: StyleItem[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

const StylePickerRow: React.FC<StylePickerRowProps> = ({
  styles_data,
  selectedIds,
  onToggle,
}) => (
  <View style={styles.section}>
    
    <View style={styles.header}>
      <Text style={styles.sectionTitle}>Style Selection</Text>
      <Text style={styles.sectionSubtitle}>
        Pick the aesthetics for your multi-verse generation
      </Text>
    </View>

    
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scrollView}
    >
      {styles_data.map((item) => {
        const selected = selectedIds.includes(item.id);
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.cardWrapper}
            onPress={() => onToggle(item.id)}
            activeOpacity={0.85}
          >
            
            <View
              style={[
                styles.imageCard,
                selected && styles.imageCardSelected,
              ]}
            >
              <Image
                source={{ uri: item.imageUri }}
                style={[
                  styles.cardImage,
                  !selected && styles.cardImageGrayscale,
                ]}
                resizeMode="cover"
              />

              
              {selected && (
                <View style={styles.selectedOverlay}>
                  <View style={styles.checkCircle}>
                    <Text style={styles.checkMark}>✓</Text>
                  </View>
                </View>
              )}
            </View>

            
            <Text
              style={[
                styles.cardLabel,
                selected ? styles.cardLabelSelected : styles.cardLabelDefault,
              ]}
            >
              {item.label.toUpperCase()}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.xxxl,
  },
  header: {
    marginBottom: Spacing.xxl,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.onSurface,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.onSurfaceVariant,
  },

  scrollView: {
    marginHorizontal: -Spacing.xxl,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.lg,
  },

  cardWrapper: {
    width: CARD_WIDTH,
    alignItems: 'center',
  },
  imageCard: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerLow,
    marginBottom: Spacing.md,
    position: 'relative',
  },
  imageCardSelected: {
    borderWidth: 2.5,
    borderColor: Colors.primary,
    // shadow glow
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  // React Native doesn't have a native grayscale filter,
  // so we simulate unselected cards with low opacity
  cardImageGrayscale: {
    opacity: 0.55,
  },

  selectedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: `${Colors.primary}22`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircle: {
    position: 'absolute',
    bottom: Spacing.sm,
    right: Spacing.sm,
    width: 28,
    height: 28,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  checkMark: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: '700',
  },

  cardLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  cardLabelSelected: {
    color: Colors.primary,
  },
  cardLabelDefault: {
    color: Colors.onSurfaceVariant,
  },
});

export default StylePickerRow;
