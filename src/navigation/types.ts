import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { ScanResult } from '@/types';

import { ROUTES } from './routes';

export type RootStackParamList = {
  [ROUTES.Home]: undefined;
  [ROUTES.Scanner]: undefined;
  [ROUTES.Result]: { scanResult: ScanResult };
  [ROUTES.History]: undefined;
  [ROUTES.Settings]: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
