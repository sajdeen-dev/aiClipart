import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

export type GeneratePhase = 'idle' | 'running' | 'done';

interface StylePickerCTAsProps {
  phase: GeneratePhase;
  onGenerate: () => void;
  onViewResults?: () => void;
  onRetake?: () => void;
  hasSelection: boolean;
}

const StylePickerCTAs: React.FC<StylePickerCTAsProps> = ({
  phase,
  onGenerate,
  onViewResults,
  onRetake,
  hasSelection,
}) => {
  const primaryDisabled =
    phase === 'running' || (phase === 'idle' && !hasSelection);

  const showViewResults = phase === 'done';

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.generateBtn, primaryDisabled && styles.btnDisabled]}
        onPress={showViewResults ? onViewResults : onGenerate}
        activeOpacity={0.85}
        disabled={primaryDisabled}
      >
        {phase === 'running' ? (
          <View style={styles.row}>
            <ActivityIndicator color={Colors.white} />
            <Text style={styles.generateLabel}>Generating…</Text>
          </View>
        ) : (
          <Text style={styles.generateLabel}>
            {showViewResults ? 'View results' : 'Generate selected styles'}
          </Text>
        )}
      </TouchableOpacity>

      {!showViewResults ? (
        <TouchableOpacity
          style={styles.retakeBtn}
          onPress={onRetake}
          activeOpacity={0.85}
        >
          <Text style={styles.retakeLabel}>Retake photo</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.retakeBtn}
          onPress={onGenerate}
          activeOpacity={0.85}
        >
          <Text style={styles.retakeLabel}>Regenerate</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },

  generateBtn: {
    width: '100%',
    paddingVertical: Spacing.xl,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  btnDisabled: {
    opacity: 0.5,
    shadowOpacity: 0,
    elevation: 0,
  },
  generateLabel: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 0.1,
  },

  retakeBtn: {
    width: '100%',
    paddingVertical: Spacing.xl,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: `${Colors.outlineVariant}44`,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  retakeLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.onSurface,
    letterSpacing: 0.1,
  },
});

export default StylePickerCTAs;
