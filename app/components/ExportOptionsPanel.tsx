import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface ExportOption {
  id: string;
  label: string;
  icon: string;
  bgColor: string;
  iconColor: string;
}

const EXPORT_OPTIONS: ExportOption[] = [
  {
    id: 'png',
    label: 'Download PNG',
    icon: '🖼',
    bgColor: `${Colors.primary}18`,
    iconColor: Colors.primary,
  },
  {
    id: 'svg',
    label: 'Download SVG',
    icon: '📐',
    bgColor: `${Colors.secondaryContainer}55`,
    iconColor: Colors.secondary,
  },
];

interface ExportOptionsPanelProps {
  onDownload?: (format: string) => void;
  onShare?: () => void;
}

const ExportOptionsPanel: React.FC<ExportOptionsPanelProps> = ({
  onDownload,
  onShare,
}) => (
  <View style={styles.container}>
    <Text style={styles.sectionTitle}>Export Options</Text>

    
    <View style={styles.grid}>
      {EXPORT_OPTIONS.map((opt) => (
        <TouchableOpacity
          key={opt.id}
          style={styles.exportCard}
          onPress={() => onDownload?.(opt.id)}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBubble, { backgroundColor: opt.bgColor }]}>
            <Text style={styles.iconEmoji}>{opt.icon}</Text>
          </View>
          <Text style={styles.exportLabel}>{opt.label.toUpperCase()}</Text>
        </TouchableOpacity>
      ))}
    </View>

    
    <TouchableOpacity
      style={styles.shareBtn}
      onPress={onShare}
      activeOpacity={0.85}
    >
      <Text style={styles.shareIcon}>↗</Text>
      <Text style={styles.shareLabel}>Native Share</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xxl,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.onSurface,
    letterSpacing: -0.3,
    marginBottom: Spacing.lg,
  },


  grid: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  exportCard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xxl,
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
  },
  iconBubble: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 22,
  },
  exportLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    textAlign: 'center',
  },

  // Share button
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xl,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
  },
  shareIcon: {
    fontSize: 18,
    color: Colors.white,
    fontWeight: '700',
  },
  shareLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.2,
  },
});

export default ExportOptionsPanel;
