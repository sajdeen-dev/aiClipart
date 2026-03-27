import type { StyleResult } from '../services/clipartGeneration';

export type RootStackParamList = {
  Home: undefined;
  Upload: undefined;
  StylePicker: { sourceUri: string };
  Result: { sourceUri: string; results: StyleResult[] };
};
