import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

export interface StyleCardData {
  id: string;
  label: string;
  description: string;
  icon: string;           // emoji or single char
  iconColor: string;
  offsetTop?: number;     // vertical stagger for bento effect
}

interface StyleCardProps extends StyleCardData {
  onPress?: (id: string) => void;
}

const StyleCard: React.FC<StyleCardProps> = ({
  id,
  label,
  description,
  icon,
  iconColor,
  offsetTop = 0,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, { marginTop: offsetTop }]}
      activeOpacity={0.8}
      onPress={() => onPress?.(id)}
    >

      <View style={[styles.iconBubble]}>
        <Text style={[styles.icon, { color: iconColor }]}>{icon}</Text>
      </View>


      <View style={styles.textBlock}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  iconBubble: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 22,
  },
  textBlock: {
    gap: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  description: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  },
});

export default StyleCard;
