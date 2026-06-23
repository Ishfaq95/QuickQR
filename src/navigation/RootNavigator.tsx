import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '@/navigation/routes';
import type { RootStackParamList } from '@/navigation/types';
import {
  HistoryScreen,
  HomeScreen,
  ResultScreen,
  ScannerScreen,
  SettingsScreen,
} from '@/screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName={ROUTES.Home} screenOptions={{ headerShown: false }}>
      <Stack.Screen component={HomeScreen} name={ROUTES.Home} />
      <Stack.Screen component={ScannerScreen} name={ROUTES.Scanner} />
      <Stack.Screen component={ResultScreen} name={ROUTES.Result} />
      <Stack.Screen component={HistoryScreen} name={ROUTES.History} />
      <Stack.Screen component={SettingsScreen} name={ROUTES.Settings} />
    </Stack.Navigator>
  );
}
