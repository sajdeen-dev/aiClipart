import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface PromptTag {
  label: string;
}

interface CreativeFlowPanelProps {
  onCreateAnother?: () => void;
  onSaveToGallery?: () => void;
  prompt?: string;
  tags?: PromptTag[];
}

const CHEVRON = '›';

const CreativeFlowPanel: React.FC<CreativeFlowPanelProps> = ({
  onCreateAnother,
  onSaveToGallery,
  prompt = '"Ethereal neon threads weaving through a digital fabric of cyan and magenta, cinematic volumetric lighting, hyper-realistic textures."',
  tags = [
    { label: '4K RAW' },
    { label: 'Style: Cyber' },
    { label: '16:9' },
  ],
}) => (
  <View style={styles.card}>
    
    <Text style={styles.cardTitle}>Creative Flow</Text>

    
    <View style={styles.rowList}>
      <ActionRow
        icon="✦"
        iconColor={Colors.primary}
        label="Create Another"
        onPress={onCreateAnother}
      />
      <ActionRow
        icon="♥"
        iconColor={Colors.secondary}
        label="Save to Gallery"
        onPress={onSaveToGallery}
      />
    </View>

    
    <View style={styles.divider} />

    
    <Text style={styles.promptLabel}>GENERATION PROMPT</Text>
    <Text style={styles.promptText}>{prompt}</Text>

    
    <View style={styles.tagsRow}>
      {tags.map((tag, i) => (
        <View key={i} style={styles.tag}>
          <Text style={styles.tagText}>{tag.label.toUpperCase()}</Text>
        </View>
      ))}
    </View>
  </View>
);

/* ── Row item ────────────────────────────────────── */
interface ActionRowProps {
  icon: string;
  iconColor: string;
  label: string;
  onPress?: () => void;
}

const ActionRow: React.FC<ActionRowProps> = ({ icon, iconColor, label, onPress }) => (
  <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.rowLeft}>
      <Text style={[styles.rowIcon, { color: iconColor }]}>{icon}</Text>
      <Text style={styles.rowLabel}>{label}</Text>
    </View>
    <Text style={styles.chevron}>{CHEVRON}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.lg,
    padding: Spacing.xxl,
    marginBottom: Spacing.xxl,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.onSurface,
    marginBottom: Spacing.lg,
  },

  rowList: {
    gap: Spacing.sm,
    marginBottom: Spacing.xxl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.lg,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  rowIcon: {
    fontSize: 18,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  chevron: {
    fontSize: 22,
    color: Colors.outline,
    lineHeight: 26,
  },

  divider: {
    height: 1,
    backgroundColor: `${Colors.outlineVariant}33`,
    marginBottom: Spacing.xxl,
  },

  promptLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    color: Colors.outline,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  promptText: {
    fontSize: 13,
    color: Colors.onSurfaceVariant,
    lineHeight: 20,
    fontStyle: 'italic',
    marginBottom: Spacing.lg,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  tag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    backgroundColor: Colors.surfaceContainerHighest,
    borderRadius: Radius.full,
  },
  tagText: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.onSurfaceVariant,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});

export default CreativeFlowPanel;
