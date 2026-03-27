import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

import UploadPhotoTopBar from '../components/UploadPhotoTopBar';
import UploadHeroHeader from '../components/UploadHeroHeader';
import ImagePreviewCard from '../components/ImagePreviewCard';
import QualityTipsCard from '../components/QualityTipsCard';
import UseCameraButton from '../components/UseCameraButton';
import ContinueButton from '../components/ContinueButton';
import { Colors, Spacing } from '../theme';
import { pickFromCamera, pickFromLibrary } from '../utils/pickImage';

const AVATAR_URI =
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const UploadScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const showPickError = (e: unknown) => {
    const msg = e instanceof Error ? e.message : 'Something went wrong';
    if (msg === 'Cancelled' || msg.includes('cancel')) {
      return;
    }
    Alert.alert('Photo', msg);
  };

  const handleBrowse = async () => {
    try {
      const uri = await pickFromLibrary();
      setPhotoUri(uri);
    } catch (e) {
      showPickError(e);
    }
  };

  const handleCamera = async () => {
    try {
      const uri = await pickFromCamera();
      setPhotoUri(uri);
    } catch (e) {
      showPickError(e);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <UploadPhotoTopBar
        avatarUri={AVATAR_URI}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <UploadHeroHeader />

        <ImagePreviewCard
          imageUri={photoUri}
          onCrop={() => undefined}
          onRotate={() => undefined}
          onDelete={() => setPhotoUri(null)}
          onPickImage={handleBrowse}
        />

        <QualityTipsCard />
        <UseCameraButton onPress={handleCamera} />

        <ContinueButton
          onPress={() => {
            if (photoUri) {
              navigation.navigate('StylePicker', { sourceUri: photoUri });
            }
          }}
          disabled={!photoUri}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const TOP_NAV_HEIGHT =
  (Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 44) + 64;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: {
    paddingTop: TOP_NAV_HEIGHT + Spacing.lg,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl + 8,
  },
});

export default UploadScreen;
