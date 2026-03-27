import React from 'react';
import { ScrollView, StyleSheet, StatusBar } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import TopAppBar, { TOP_APP_BAR_BODY_HEIGHT } from '../components/TopAppBar';
import HeroBeforeAfter from '../components/HeroBeforeAfter';
import HeroContent from '../components/HeroContent';
import StylesGrid from '../components/StylesGrid';
import BottomNavBar from '../components/BottomNavBar';
import { Colors, Spacing } from '../theme';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const insets = useSafeAreaInsets();
  const scrollTopPad = insets.top + TOP_APP_BAR_BODY_HEIGHT + Spacing.sm;

  // Replace with real URIs or leave undefined for placeholder rendering
  const ORIGINAL_URI =
    'https://images.unsplash.com/photo-1529111290557-82f6d5c6cf85?w=800&auto=format&fit=crop';
  const GENERATED_URI =
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&auto=format&fit=crop';

  const AVATAR_URI =
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop';

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      
      <TopAppBar
        avatarUri={AVATAR_URI}
        onMenuPress={() => console.log('menu')}
        onProfilePress={() => console.log('profile')}
      />

      
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: scrollTopPad },
        ]}
        showsVerticalScrollIndicator={false}
      >
        
        <HeroBeforeAfter
          originalUri={ORIGINAL_URI}
          generatedUri={GENERATED_URI}
        />

        
        <HeroContent
          onGetStarted={() => navigation.navigate('Upload')}
          onUploadImage={() => navigation.navigate('Upload')}
        />

        
        <StylesGrid onStylePress={(id) => console.log('style:', id)} />
      </ScrollView>

      <BottomNavBar
        label="Create"
        onPress={() => navigation.navigate('Upload')}
      />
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

export default HomeScreen;
