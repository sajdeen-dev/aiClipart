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
const CARD_WIDTH = SCREEN_WIDTH - Spacing.xxl * 2;
const CARD_HEIGHT = CARD_WIDTH * (5 / 4); // 4:5 ratio

interface ImagePreviewCardProps {
  imageUri?: string | null;
  onCrop?: () => void;
  onRotate?: () => void;
  onDelete?: () => void;
  onPickImage?: () => void;
}

/* ─── Empty state (no image selected) ───────────────── */
const EmptyState: React.FC<{ onPickImage?: () => void }> = ({ onPickImage }) => (
  <TouchableOpacity
    style={styles.emptyContainer}
    onPress={onPickImage}
    activeOpacity={0.8}
  >
   
    <View style={styles.dashedBorder}>
      <View style={styles.emptyInner}>
   
        <View style={styles.iconBubble}>
          <Text style={styles.cameraIcon}>📷</Text>
        </View>

        <Text style={styles.emptyTitle}>Upload your canvas</Text>
        <Text style={styles.emptySubtitle}>
          Drag and drop your photo here, or browse your files to start creating.
        </Text>

        <TouchableOpacity style={styles.browseButton} onPress={onPickImage} activeOpacity={0.85}>
          <Text style={styles.browseButtonIcon}>⬆</Text>
          <Text style={styles.browseButtonText}>Browse Files</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
);


const PreviewState: React.FC<{
  imageUri: string;
  onCrop?: () => void;
  onRotate?: () => void;
  onDelete?: () => void;
}> = ({ imageUri, onCrop, onRotate, onDelete }) => (
  <View style={styles.previewContainer}>
   
    <Image
      source={{ uri: imageUri }}
      style={styles.previewImage}
      resizeMode="cover"
    />

   
    <View style={styles.readyBadge}>
      <Text style={styles.readyBadgeText}>READY TO PROCESS</Text>
    </View>

   
    <View style={styles.toolbar}>
 
      <TouchableOpacity
        style={styles.toolButton}
        onPress={onCrop}
        activeOpacity={0.8}
      >
        <Text style={styles.toolIcon}>⬜</Text>
      </TouchableOpacity>

 
      <TouchableOpacity
        style={styles.toolButton}
        onPress={onRotate}
        activeOpacity={0.8}
      >
        <Text style={styles.toolIcon}>↻</Text>
      </TouchableOpacity>

 
      <View style={styles.toolDivider} />

 
      <TouchableOpacity
        style={[styles.toolButton, styles.toolButtonDelete]}
        onPress={onDelete}
        activeOpacity={0.8}
      >
        <Text style={styles.deleteIcon}>🗑</Text>
      </TouchableOpacity>
    </View>
  </View>
);

/* ─── Main component ─────────────────────────────────── */
const ImagePreviewCard: React.FC<ImagePreviewCardProps> = ({
  imageUri,
  onCrop,
  onRotate,
  onDelete,
  onPickImage,
}) => (
  <View style={[styles.card, { height: CARD_HEIGHT }]}>
    {imageUri ? (
      <PreviewState
        imageUri={imageUri}
        onCrop={onCrop}
        onRotate={onRotate}
        onDelete={onDelete}
      />
    ) : (
      <EmptyState onPickImage={onPickImage} />
    )}
  </View>
);

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.surfaceContainerLowest,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    marginBottom: Spacing.xxl,
  },

  // ── Empty state ──────────────────────────────────────
  emptyContainer: {
    flex: 1,
  },
  dashedBorder: {
    flex: 1,
    borderRadius: Radius.xl,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.primary + '66', // 40% opacity
    backgroundColor: Colors.surfaceContainerLow + '80',
  },
  emptyInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xxxl,
  },
  iconBubble: {
    width: 72,
    height: 72,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary + '18',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxl,
  },
  cameraIcon: {
    fontSize: 30,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.onSurface,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.xxxl,
    maxWidth: 260,
  },
  browseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    elevation: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  browseButtonIcon: {
    fontSize: 14,
    color: Colors.onPrimary,
  },
  browseButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.onPrimary,
  },

  // ── Preview state ────────────────────────────────────
  previewContainer: {
    flex: 1,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },

  // Ready badge
  readyBadge: {
    position: 'absolute',
    top: Spacing.xxl,
    right: Spacing.xxl,
    backgroundColor: Colors.secondaryContainer,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  readyBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.onSecondaryContainer,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },

  // Floating toolbar
  toolbar: {
    position: 'absolute',
    bottom: Spacing.xxl,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(245,246,247,0.72)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  toolButton: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  toolButtonDelete: {
    backgroundColor: Colors.tertiaryContainer + '40',
  },
  toolIcon: {
    fontSize: 18,
    color: Colors.onSurface,
  },
  deleteIcon: {
    fontSize: 18,
    color: Colors.tertiary,
  },
  toolDivider: {
    width: 1,
    height: 24,
    backgroundColor: Colors.outlineVariant + '60',
    marginHorizontal: Spacing.xs,
  },
});

export default ImagePreviewCard;
