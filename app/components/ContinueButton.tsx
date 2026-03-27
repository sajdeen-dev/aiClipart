import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface ContinueButtonProps {
  label?: string;
  onPress?: () => void;
  disabled?: boolean;
}

const ContinueButton: React.FC<ContinueButtonProps> = ({
  label = 'Continue to Styles',
  onPress,
  disabled = false,
}) => (
  <TouchableOpacity
    style={[styles.button, disabled && styles.disabled]}
    onPress={onPress}
    activeOpacity={0.88}
    disabled={disabled}
  >
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.arrow}>→</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xl + 4,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primary,
    elevation: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
  },
  disabled: { opacity: 0.5, elevation: 0, shadowOpacity: 0 },
  label: { fontSize: 18, fontWeight: '700', color: Colors.onPrimary, letterSpacing: 0.2 },
  arrow: { fontSize: 20, color: Colors.onPrimary, fontWeight: '600' },
});

export default ContinueButton;
