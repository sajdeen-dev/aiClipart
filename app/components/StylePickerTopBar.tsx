import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

interface StylePickerTopBarProps {
  onBackPress?: () => void;
  avatarUri?: string;
}

const StylePickerTopBar: React.FC<StylePickerTopBarProps> = ({
  onBackPress,
  avatarUri,
}) => (
  <View style={styles.container}>
    
    <View style={styles.left}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={onBackPress}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <View style={styles.arrowShaft} />
        <View style={styles.arrowHeadTop} />
        <View style={styles.arrowHeadBottom} />
      </TouchableOpacity>
      <Text style={styles.title}>Choose Your Styles</Text>
    </View>

    
    <View style={styles.avatarRing}>
      <View style={styles.avatarInner}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarEmoji}>🧑</Text>
          </View>
        )}
      </View>
    </View>
  </View>
);

const TOP_INSET =
  (Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 44);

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
  backBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowShaft: {
    position: 'absolute',
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.primary,
    left: 0,
    top: 15,
  },
  arrowHeadTop: {
    position: 'absolute',
    width: 9,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.primary,
    left: 0,
    top: 10,
    transform: [{ rotate: '-45deg' }, { translateX: 2 }],
  },
  arrowHeadBottom: {
    position: 'absolute',
    width: 9,
    height: 2,
    borderRadius: 1,
    backgroundColor: Colors.primary,
    left: 0,
    top: 20,
    transform: [{ rotate: '45deg' }, { translateX: 2 }],
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: -0.3,
  },

  avatarRing: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    padding: 2,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    width: 38,
    height: 38,
    borderRadius: Radius.full,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.surfaceContainerLowest,
    backgroundColor: Colors.surfaceContainerHigh,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 18 },
});

export default StylePickerTopBar;
