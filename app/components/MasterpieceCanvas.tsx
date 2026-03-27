import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Colors, Radius, Spacing } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDE_PAD = Spacing.xxl * 2;
const CANVAS_WIDTH = SCREEN_WIDTH - SIDE_PAD;
const CANVAS_HEIGHT = CANVAS_WIDTH * (5 / 4); // 4:5

interface MasterpieceCanvasProps {
  imageUri?: string;
  onViewOriginal?: () => void;
  onZoomIn?: () => void;
  onFullscreen?: () => void;
}

const MasterpieceCanvas: React.FC<MasterpieceCanvasProps> = ({
  imageUri,
  onViewOriginal,
  onZoomIn,
  onFullscreen,
}) => (
  <View style={styles.wrapper}>
   
    <View style={styles.genBadge}>
      <Text style={styles.genBadgeText}>GEN-4 AI MODEL</Text>
    </View>

   
    <View style={styles.canvas}>
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]} />
      )}

     
      <TouchableOpacity
        style={styles.viewOriginalBtn}
        onPress={onViewOriginal}
        activeOpacity={0.85}
      >
        <Text style={styles.viewOriginalIcon}>⇄</Text>
        <Text style={styles.viewOriginalText}>View Original</Text>
      </TouchableOpacity>

     
      <View style={styles.actionStack}>
        <TouchableOpacity style={styles.glassIconBtn} onPress={onZoomIn} activeOpacity={0.85}>
          <Text style={styles.glassIcon}>🔍</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.glassIconBtn} onPress={onFullscreen} activeOpacity={0.85}>
          <Text style={styles.glassIcon}>⛶</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.xxxl + Spacing.xl,
    position: 'relative',
  },

  // Tilted badge
  genBadge: {
    position: 'absolute',
    top: -14,
    left: -6,
    zIndex: 10,
    backgroundColor: Colors.primaryContainer,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    transform: [{ rotate: '-2deg' }],
    elevation: 6,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  genBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  // Canvas
  canvas: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerHigh,
    elevation: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 40,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    backgroundColor: Colors.surfaceContainer,
  },

  // View Original glass pill
  viewOriginalBtn: {
    position: 'absolute',
    bottom: Spacing.xxl,
    left: Spacing.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(245,246,247,0.72)',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  viewOriginalIcon: {
    fontSize: 16,
    color: Colors.onSurface,
  },
  viewOriginalText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.onSurface,
  },

  // Zoom/Fullscreen stack
  actionStack: {
    position: 'absolute',
    top: Spacing.xxl,
    right: Spacing.xxl,
    gap: Spacing.md,
  },
  glassIconBtn: {
    width: 46,
    height: 46,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(245,246,247,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  glassIcon: {
    fontSize: 18,
  },
});

export default MasterpieceCanvas;
