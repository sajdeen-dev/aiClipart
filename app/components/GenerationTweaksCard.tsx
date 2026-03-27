import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

export type IntensityPreset = 'subtle' | 'balanced' | 'bold';

const PRESET_VALUES: Record<IntensityPreset, number> = {
  subtle: 0.58,
  balanced: 0.72,
  bold: 0.86,
};

interface GenerationTweaksCardProps {
  promptExtra: string;
  onPromptExtraChange: (v: string) => void;
  intensityPreset: IntensityPreset;
  onIntensityPresetChange: (p: IntensityPreset) => void;
  disabled?: boolean;
}

const GenerationTweaksCard: React.FC<GenerationTweaksCardProps> = ({
  promptExtra,
  onPromptExtraChange,
  intensityPreset,
  onIntensityPresetChange,
  disabled = false,
}) => (
  <View style={[styles.wrap, disabled && styles.wrapDisabled]}>
    <Text style={styles.title}>Creative tweaks</Text>
    <Text style={styles.hint}>
      Optional text is appended to each style&apos;s prompt. Strength maps to
      img2img strength on the server (higher = more stylized).
    </Text>

    <Text style={styles.label}>Extra prompt</Text>
    <TextInput
      style={styles.input}
      placeholder="e.g. wearing a red scarf, soft lighting"
      placeholderTextColor={Colors.onSurfaceVariant}
      value={promptExtra}
      onChangeText={onPromptExtraChange}
      multiline
      editable={!disabled}
    />

    <Text style={styles.label}>Style strength</Text>
    <View style={styles.presetRow}>
      {(['subtle', 'balanced', 'bold'] as const).map((key) => (
        <TouchableOpacity
          key={key}
          style={[
            styles.presetBtn,
            intensityPreset === key && styles.presetBtnActive,
          ]}
          onPress={() => onIntensityPresetChange(key)}
          disabled={disabled}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.presetLabel,
              intensityPreset === key && styles.presetLabelActive,
            ]}
          >
            {key.charAt(0).toUpperCase() + key.slice(1)}{' '}
            <Text style={styles.presetVal}>
              ({PRESET_VALUES[key].toFixed(2)})
            </Text>
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

export function intensityFromPreset(preset: IntensityPreset): number {
  return PRESET_VALUES[preset];
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: Spacing.xxl,
    padding: Spacing.xl,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: `${Colors.outlineVariant}33`,
  },
  wrapDisabled: { opacity: 0.6 },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.onSurface,
    marginBottom: Spacing.sm,
  },
  hint: {
    fontSize: 12,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  input: {
    minHeight: 72,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surfaceContainerLow,
    color: Colors.onSurface,
    fontSize: 15,
    marginBottom: Spacing.lg,
    textAlignVertical: 'top',
  },
  presetRow: { gap: Spacing.sm },
  presetBtn: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainerLow,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  presetBtnActive: {
    borderColor: Colors.primary,
    backgroundColor: `${Colors.primary}14`,
  },
  presetLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  presetLabelActive: { color: Colors.primary },
  presetVal: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
  },
});

export default GenerationTweaksCard;
