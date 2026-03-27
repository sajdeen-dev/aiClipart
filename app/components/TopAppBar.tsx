import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius, Spacing } from '../theme';

/** Padding above bar row + row height + padding below (matches exported layout). */
const ROW_SIZE = 36;
const PAD_V = Spacing.sm;

/** Use with `useSafeAreaInsets().top` for scroll `contentContainerStyle.paddingTop`. */
export const TOP_APP_BAR_BODY_HEIGHT = PAD_V + ROW_SIZE + PAD_V;

interface TopAppBarProps {
  onMenuPress?: () => void;
  onProfilePress?: () => void;
  avatarUri?: string;
}

const TopAppBar: React.FC<TopAppBarProps> = ({
  onMenuPress,
  onProfilePress,
  avatarUri,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + PAD_V,
          paddingBottom: PAD_V,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.leftSection}
        onPress={onMenuPress}
        activeOpacity={0.7}
      />

      <TouchableOpacity onPress={onProfilePress} activeOpacity={0.8}>
        <View style={styles.avatarContainer}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarEmoji}>👤</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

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
    paddingHorizontal: Spacing.xxl,
    backgroundColor: 'rgba(245,246,247,0.85)',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    minWidth: ROW_SIZE,
    minHeight: ROW_SIZE,
  },
  menuIconContainer: {
    width: 22,
    height: 16,
    justifyContent: 'space-between',
  },
  menuLine: {
    height: 2,
    backgroundColor: Colors.primary,
    borderRadius: 1,
  },
  menuLineTop: {
    width: 22,
  },
  menuLineBottom: {
    width: 14,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.5,
    marginLeft: Spacing.sm,
  },
  avatarContainer: {
    width: ROW_SIZE,
    height: ROW_SIZE,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainerHigh,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: ROW_SIZE,
    height: ROW_SIZE,
    borderRadius: Radius.full,
  },
  avatarPlaceholder: {
    width: ROW_SIZE,
    height: ROW_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 18,
  },
});

export default TopAppBar;
