import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface UseCameraButtonProps {
  onPress?: () => void;
}

const UseCameraButton: React.FC<UseCameraButtonProps> = ({ onPress }) => (
  <TouchableOpacity
    style={styles.button}
    onPress={onPress}
    activeOpacity={0.82}
  >
    
    <View style={styles.leftSection}>
      <View style={styles.iconCircle}>
        <Text style={styles.cameraEmoji}>📷</Text>
      </View>
      <View>
        <Text style={styles.label}>Use Camera</Text>
        <Text style={styles.sublabel}>Snap a fresh portrait now</Text>
      </View>
    </View>

    
    <Text style={styles.chevron}>›</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraEmoji: {
    fontSize: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: 2,
  },
  sublabel: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
  },
  chevron: {
    fontSize: 26,
    color: Colors.outlineVariant,
    fontWeight: '300',
    lineHeight: 28,
  },
});

export default UseCameraButton;
