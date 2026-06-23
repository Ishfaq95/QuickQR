import { Alert } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';

import { fromDatabaseError } from '@/errors';
import { HistoryScreen } from '@/screens/HistoryScreen';
import { hasText, renderWithProviders } from '@/testUtils/renderWithProviders';
import type { ScanHistoryEntry } from '@/types/scanHistory';

const mockGoBack = jest.fn();
const mockNavigate = jest.fn();
const mockRefresh = jest.fn();
const mockClearAll = jest.fn();
const mockDeleteEntry = jest.fn();

jest.mock('@/navigation', () => ({
  ROUTES: {
    Home: 'Home',
    Scanner: 'Scanner',
    Result: 'Result',
    History: 'History',
    Settings: 'Settings',
  },
}));

jest.mock('@/screens/home/homeHelpers', () => ({
  formatScanTimestamp: () => 'Today',
  getScanPreviewValue: (scanResult: { value: string }) => scanResult.value,
}));

const sampleEntry: ScanHistoryEntry = {
  id: 'entry-1',
  type: 'url',
  value: 'https://example.com',
  scannedAt: 1_700_000_000_000,
  scanResult: {
    value: 'https://example.com',
    format: 'qr',
    scannedAt: 1_700_000_000_000,
  },
};

let mockScanHistoryState = {
  clearAll: mockClearAll,
  deleteEntry: mockDeleteEntry,
  entries: [] as ScanHistoryEntry[],
  error: null as ReturnType<typeof fromDatabaseError> | null,
  isLoading: false,
  isRefreshing: false,
  refresh: mockRefresh,
};

jest.mock('@/hooks', () => ({
  useScanHistory: () => mockScanHistoryState,
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
  useFocusEffect: jest.fn(),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

describe('HistoryScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockScanHistoryState = {
      clearAll: mockClearAll,
      deleteEntry: mockDeleteEntry,
      entries: [],
      error: null,
      isLoading: false,
      isRefreshing: false,
      refresh: mockRefresh,
    };
  });

  it('shows a loading state while history is loading', () => {
    mockScanHistoryState.isLoading = true;

    const tree = renderWithProviders(<HistoryScreen />);

    expect(hasText(tree.root, 'Loading history…')).toBe(true);
  });

  it('shows an empty state when there are no saved scans', () => {
    const tree = renderWithProviders(<HistoryScreen />);

    expect(hasText(tree.root, 'No scan history yet')).toBe(true);
    expect(hasText(tree.root, 'Scans you save will appear here.')).toBe(true);
  });

  it('shows an error state with retry when loading fails', () => {
    mockScanHistoryState.error = fromDatabaseError('load', new Error('SQLITE_CORRUPT'));

    const tree = renderWithProviders(<HistoryScreen />);
    const retryButton = tree.root.findAll(
      node => node.props?.label === 'Try again',
    )[0];

    expect(hasText(tree.root, 'Unable to load history')).toBe(true);
    expect(retryButton).toBeDefined();

    ReactTestRenderer.act(() => {
      retryButton.props.onPress();
    });

    expect(mockRefresh).toHaveBeenCalled();
  });

  it('renders saved scans in the list', () => {
    mockScanHistoryState.entries = [sampleEntry];

    const tree = renderWithProviders(<HistoryScreen />);

    expect(hasText(tree.root, 'https://example.com')).toBe(true);
  });

  it('prompts before clearing all history', () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    mockScanHistoryState.entries = [sampleEntry];

    const tree = renderWithProviders(<HistoryScreen />);
    const clearButton = tree.root.findAll(
      node => node.props?.accessibilityLabel === 'Clear all history',
    )[0];

    ReactTestRenderer.act(() => {
      clearButton.props.onPress();
    });

    expect(alertSpy).toHaveBeenCalledWith(
      'Clear history?',
      'This will permanently remove all saved scans.',
      expect.arrayContaining([
        expect.objectContaining({ text: 'Cancel' }),
        expect.objectContaining({ text: 'Clear all' }),
      ]),
    );

    alertSpy.mockRestore();
  });
});
