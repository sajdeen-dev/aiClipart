import React, { useCallback, useRef, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

import StylePickerTopBar from '../components/StylePickerTopBar';
import StylePickerRow, { StyleItem } from '../components/StylePickerRow';
import ActiveGenerationsGrid from '../components/ActiveGenerationsGrid';
import StylePickerCTAs, { GeneratePhase } from '../components/StylePickerCTAs';
import GenerationTweaksCard, {
  intensityFromPreset,
  type IntensityPreset,
} from '../components/GenerationTweaksCard';
import type { GenerationCardData } from '../components/GenerationCard';
import { Colors, Spacing } from '../theme';
import { MIN_GENERATE_INTERVAL_MS } from '../config';
import { generateClipartParallel, type StyleResult } from '../services/clipartGeneration';

const STYLE_OPTIONS: StyleItem[] = [
  {
    id: 'cartoon',
    label: 'Cartoon',
    imageUri:
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&auto=format&fit=crop',
  },
  {
    id: 'flat',
    label: 'Flat',
    imageUri:
      'https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=300&auto=format&fit=crop',
  },
  {
    id: 'anime',
    label: 'Anime',
    imageUri:
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300&auto=format&fit=crop',
  },
  {
    id: 'pixel',
    label: 'Pixel Art',
    imageUri:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&auto=format&fit=crop',
  },
  {
    id: 'sketch',
    label: 'Sketch',
    imageUri:
      'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=300&auto=format&fit=crop',
  },
];

const AVATAR_URI =
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'StylePicker'>;

const StylePickerScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { params } = useRoute<Route>();
  const sourceUri = params.sourceUri;

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    STYLE_OPTIONS.map((s) => s.id),
  );
  const [phase, setPhase] = useState<GeneratePhase>('idle');
  const [cards, setCards] = useState<GenerationCardData[]>([]);
  const resultsRef = useRef<StyleResult[]>([]);
  const lastRunRef = useRef(0);
  const [promptExtra, setPromptExtra] = useState('');
  const [intensityPreset, setIntensityPreset] =
    useState<IntensityPreset>('balanced');

  const handleToggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const labelFor = useCallback(
    (id: string) => STYLE_OPTIONS.find((s) => s.id === id)?.label,
    [],
  );

  const runGeneration = useCallback(async () => {
    const now = Date.now();
    if (now - lastRunRef.current < MIN_GENERATE_INTERVAL_MS) {
      Alert.alert(
        'Please wait',
        'Give the engine a moment before starting another batch.',
      );
      return;
    }
    lastRunRef.current = now;

    setPhase('running');
    setCards(
      selectedIds.map((id) => ({
        id,
        label: labelFor(id),
        status: 'skeleton',
      })),
    );

    await new Promise<void>((resolve) => setTimeout(resolve, 320));
    setCards((prev) =>
      prev.map((c) => ({ ...c, status: 'processing' as const })),
    );

    try {
      const { results, partialErrors } = await generateClipartParallel(
        sourceUri,
        selectedIds,
        {
          promptExtra: promptExtra.trim() || undefined,
          intensity: intensityFromPreset(intensityPreset),
        },
      );
      resultsRef.current = results;
      if (partialErrors?.length) {
        Alert.alert(
          'Partial batch',
          partialErrors
            .map((e) => `${e.styleId}: ${e.message}`)
            .join('\n'),
        );
      }
      const uriById = new Map<string, string>(
        results.map((r) => [r.styleId, r.imageUri]),
      );
      setCards((prev) =>
        prev.map((c) => {
          const uri = uriById.get(c.id);
          return uri
            ? { ...c, status: 'done' as const, imageUri: uri }
            : { ...c, status: 'error' as const };
        }),
      );
      setPhase('done');
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Generation failed';
      Alert.alert('Generation', msg);
      lastRunRef.current = 0;
      setCards((prev) =>
        prev.map((c) => ({ ...c, status: 'error' as const })),
      );
      setPhase('idle');
    }
  }, [labelFor, selectedIds, sourceUri, promptExtra, intensityPreset]);

  const goResult = () => {
    if (!resultsRef.current.length) {
      return;
    }
    navigation.navigate('Result', {
      sourceUri,
      results: resultsRef.current,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <StylePickerTopBar
        avatarUri={AVATAR_URI}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <StylePickerRow
          styles_data={STYLE_OPTIONS}
          selectedIds={selectedIds}
          onToggle={handleToggle}
        />

        <ActiveGenerationsGrid cards={cards} />

        <GenerationTweaksCard
          promptExtra={promptExtra}
          onPromptExtraChange={setPromptExtra}
          intensityPreset={intensityPreset}
          onIntensityPresetChange={setIntensityPreset}
          disabled={phase === 'running'}
        />

        <StylePickerCTAs
          phase={phase}
          hasSelection={selectedIds.length > 0}
          onGenerate={runGeneration}
          onViewResults={goResult}
          onRetake={() => navigation.navigate('Upload')}
        />
      </ScrollView>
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
    paddingTop: TOP_NAV_HEIGHT + Spacing.lg,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl + 8,
  },
});

export default StylePickerScreen;
