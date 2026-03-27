import React, { useMemo, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

import ResultTopBar from '../components/ResultTopBar';
import HeroBeforeAfter from '../components/HeroBeforeAfter';
import ExportOptionsPanel from '../components/ExportOptionsPanel';
import CreativeFlowPanel from '../components/CreativeFlowPanel';
import RelatedCreationsGrid from '../components/RelatedCreationsGrid';
import FABButton from '../components/FABButton';
import { Colors, Spacing } from '../theme';
import { downloadToCacheAndShare } from '../utils/shareDownload';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type ResultRoute = RouteProp<RootStackParamList, 'Result'>;

const ResultScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<ResultRoute>();
  const { sourceUri, results } = params;

  const [activeId, setActiveId] = useState<string>(results[0]?.styleId ?? '');

  const active = useMemo(
    () => results.find((r) => r.styleId === activeId) ?? results[0],
    [activeId, results],
  );

  const gridItems = useMemo(
    () =>
      results.map((r) => ({
        id: r.styleId,
        imageUri: r.imageUri,
        alt: r.label,
      })),
    [results],
  );

  const heroUri = active?.imageUri ?? '';

  const shareHero = async () => {
    try {
      await downloadToCacheAndShare(heroUri);
    } catch {
      Alert.alert('Share', 'Could not prepare this image to share.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <ResultTopBar
        onBackPress={() => navigation.goBack()}
        onMorePress={() => {}}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {active ? (
          <View style={styles.captionWrap}>
            <Text style={styles.captionLabel}>{active.label}</Text>
            <Text style={styles.captionHint}>Before / after</Text>
          </View>
        ) : null}

        <HeroBeforeAfter originalUri={sourceUri} generatedUri={heroUri} />

        <ExportOptionsPanel
          onDownload={(fmt) => {
            if (fmt === 'png') {
              shareHero().catch(() =>
                Alert.alert('Share', 'Could not prepare this image.'),
              );
              return;
            }
            Alert.alert(
              'SVG export',
              'Vector output needs server-side conversion. PNG share is fully supported.',
            );
          }}
          onShare={() => {
            shareHero().catch(() =>
              Alert.alert('Share', 'Could not prepare this image.'),
            );
          }}
        />

        <CreativeFlowPanel
          onCreateAnother={() => navigation.navigate('Home')}
          onSaveToGallery={() => {
            shareHero().catch(() =>
              Alert.alert('Share', 'Could not prepare this image.'),
            );
          }}
        />

        <RelatedCreationsGrid
          title="All styles"
          items={gridItems}
          onItemPress={(id) => setActiveId(id)}
        />
      </ScrollView>

      <FABButton onPress={() => navigation.navigate('Home')} />
    </SafeAreaView>
  );
};

const TOP_NAV_HEIGHT =
  (Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 44) + 64;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingTop: TOP_NAV_HEIGHT + Spacing.xl,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: 100,
  },
  captionWrap: {
    marginBottom: Spacing.lg,
  },
  captionLabel: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.onSurface,
    letterSpacing: -0.3,
  },
  captionHint: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.onSurfaceVariant,
    marginTop: Spacing.xs,
  },
});

export default ResultScreen;
