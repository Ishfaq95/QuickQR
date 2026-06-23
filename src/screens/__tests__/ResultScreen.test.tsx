import ReactTestRenderer from 'react-test-renderer';

import { ResultScreen } from '@/screens/ResultScreen';
import { QR_CONTENT_ACTIONS } from '@/types/qrContentActions';
import { hasText, renderWithProviders } from '@/testUtils/renderWithProviders';
import { performQRContentAction } from '@/utils/executeQRContentAction';

const mockGoBack = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    goBack: mockGoBack,
    navigate: jest.fn(),
  }),
  useRoute: () => ({
    params: {
      scanResult: {
        value: 'https://example.com',
        format: 'qr',
        scannedAt: 1_700_000_000_000,
      },
    },
  }),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('@/utils/executeQRContentAction', () => ({
  performQRContentAction: jest.fn(),
}));

const mockPerformQRContentAction = performQRContentAction as jest.MockedFunction<
  typeof performQRContentAction
>;

describe('ResultScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the scan result content and available actions', () => {
    const tree = renderWithProviders(<ResultScreen />);

    expect(hasText(tree.root, 'Scan Result')).toBe(true);
    expect(hasText(tree.root, 'Website')).toBe(true);
    expect(hasText(tree.root, 'https://example.com')).toBe(true);
    expect(hasText(tree.root, 'Copy to clipboard')).toBe(true);
    expect(hasText(tree.root, 'Share')).toBe(true);
    expect(hasText(tree.root, 'Open URL')).toBe(true);
  });

  it('runs the selected content action when an action row is pressed', () => {
    const tree = renderWithProviders(<ResultScreen />);
    const copyAction = tree.root.findAll(
      node => node.props?.title === 'Copy to clipboard',
    )[0];

    ReactTestRenderer.act(() => {
      copyAction.props.onPress();
    });

    expect(mockPerformQRContentAction).toHaveBeenCalledWith(
      QR_CONTENT_ACTIONS.COPY,
      expect.objectContaining({
        type: 'url',
        value: 'https://example.com',
      }),
      'https://example.com',
    );
  });
});
