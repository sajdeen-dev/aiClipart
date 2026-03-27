import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import UploadPhotoTopBar from '../components/UploadPhotoTopBar';
import UploadHeroHeader from '../components/UploadHeroHeader';
import ImagePreviewCard from '../components/ImagePreviewCard';
import QualityTipsCard from '../components/QualityTipsCard';
import UseCameraButton from '../components/UseCameraButton';
import ContinueButton from '../components/ContinueButton';
import { Colors } from '../theme';


interface UploadPhotoScreenProps {
  onBack?: () => void;
  onContinue?: () => void;
}

const AVATAR_URI =
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop';


const DEMO_IMAGE_URI =
  'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600&auto=format&fit=crop';

const STATUSBAR_HEIGHT =
  Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 44;
const TOP_NAV_HEIGHT = STATUSBAR_HEIGHT + 64;

const UploadPhotoScreen: React.FC<UploadPhotoScreenProps> = ({
  onBack,
  onContinue,
}) => {
  
  const [imageUri, setImageUri] = useState<string | null>(DEMO_IMAGE_URI);

  const handleDelete = () => setImageUri(null);
  const handlePickImage = () => {
    
    console.log('pick image');
  };
  const handleCamera = () => {
    console.log('open camera');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Floating top bar */}
      <UploadPhotoTopBar
        avatarUri={AVATAR_URI}
        onBackPress={onBack ?? (() => console.log('back'))}
      />

      {/* Scrollable content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: TOP_NAV_HEIGHT + 16 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Step 01 hero header */}
        <UploadHeroHeader />

        {/* Photo preview / empty upload zone */}
        <ImagePreviewCard
          imageUri={imageUri}
          onCrop={() => console.log('crop')}
          onRotate={() => console.log('rotate')}
          onDelete={handleDelete}
          onPickImage={handlePickImage}
        />

        {/* Quality tips bento card */}
        <QualityTipsCard />

        {/* Camera shortcut row */}
        <UseCameraButton onPress={handleCamera} />

        {/* Primary CTA */}
        <ContinueButton
          onPress={onContinue ?? (() => console.log('continue'))}
          disabled={!imageUri}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
});

export default UploadPhotoScreen;
