import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface ResultTopBarProps {
  title?: string;
  onBackPress?: () => void;
  onMorePress?: () => void;
}

const ResultTopBar: React.FC<ResultTopBarProps> = ({
  title = 'Your Masterpiece',
  onBackPress,
  onMorePress,
}) => (
  <View style={styles.container}>
    
    <View style={styles.left}>
      <TouchableOpacity
        style={styles.iconBtn}
        onPress={onBackPress}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        
        <View style={styles.arrowShaft} />
        <View style={styles.arrowHeadTop} />
        <View style={styles.arrowHeadBottom} />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>

    
    <TouchableOpacity
      style={styles.iconBtn}
      onPress={onMorePress}
      activeOpacity={0.7}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <View style={styles.dot} />
      <View style={[styles.dot, { marginVertical: 3 }]} />
      <View style={styles.dot} />
    </TouchableOpacity>
  </View>
);

const TOP_INSET = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 44;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: TOP_INSET + Spacing.md,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.xxl,
    backgroundColor: 'rgba(245,246,247,0.88)',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Back arrow
  arrowShaft: {
    position: 'absolute',
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.onSurface,
    left: 11,
    top: 19,
  },
  arrowHeadTop: {
    position: 'absolute',
    width: 9,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.onSurface,
    left: 11,
    top: 14,
    transform: [{ rotate: '-45deg' }, { translateX: 2 }],
  },
  arrowHeadBottom: {
    position: 'absolute',
    width: 9,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.onSurface,
    left: 11,
    top: 24,
    transform: [{ rotate: '45deg' }, { translateX: 2 }],
  },

  // More vert dots
  dot: {
    width: 4,
    height: 4,
    borderRadius: Radius.full,
    backgroundColor: Colors.onSurface,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.onSurface,
    letterSpacing: -0.3,
  },
});

export default ResultTopBar;
