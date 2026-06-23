export const ROUTES = {
  Home: 'Home',
  Scanner: 'Scanner',
  Result: 'Result',
  History: 'History',
  Settings: 'Settings',
} as const;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];
