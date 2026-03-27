import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface Tip {
  id: string;
  text: string;
}

const TIPS: Tip[] = [
  { id: '1', text: 'Ensure your face is clearly visible and well-lit.' },
  { id: '2', text: 'Neutral backgrounds yield the best AI results.' },
  { id: '3', text: 'High resolution (at least 1024px) recommended.' },
];

const QualityTipsCard: React.FC = () => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Text style={styles.headerIcon}>✅</Text>
      <Text style={styles.headerText}>Quality Tips</Text>
    </View>
    <View style={styles.list}>
      {TIPS.map((tip) => (
        <View key={tip.id} style={styles.tipRow}>
          <View style={styles.checkDot}>
            <Text style={styles.checkMark}>✓</Text>
          </View>
          <Text style={styles.tipText}>{tip.text}</Text>
        </View>
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.lg,
    padding: Spacing.xxl,
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  headerIcon: { fontSize: 18 },
  headerText: { fontSize: 17, fontWeight: '700', color: Colors.onSurface },
  list: { gap: Spacing.lg },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md },
  checkDot: {
    width: 20, height: 20, borderRadius: Radius.full,
    backgroundColor: Colors.primary + '20',
    alignItems: 'center', justifyContent: 'center',
    marginTop: 1, flexShrink: 0,
  },
  checkMark: { fontSize: 11, color: Colors.primary, fontWeight: '700' },
  tipText: { fontSize: 14, color: Colors.onSurfaceVariant, lineHeight: 20, flex: 1 },
});

export default QualityTipsCard;
