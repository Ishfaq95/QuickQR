import { Component, type ReactNode } from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { EmptyState } from '@/components/EmptyState';
import { fromRenderCrash, type AppError } from '@/errors';
import { useTheme } from '@/theme';

interface ErrorFallbackProps {
  error: AppError;
  onRetry: () => void;
}

function ErrorFallback({ error, onRetry }: ErrorFallbackProps) {
  const { theme } = useTheme();

  return (
    <EmptyState
      actionLabel="Try again"
      description={error.message}
      icon={
        <MaterialCommunityIcons
          color={theme.colors.onSurfaceVariant}
          name="alert-circle-outline"
          size={theme.metrics.icon.featured}
        />
      }
      onAction={onRetry}
      title={error.title}
    />
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: AppError | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    error: null,
  };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      error: fromRenderCrash(error),
    };
  }

  private handleRetry = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;

    if (error != null) {
      return <ErrorFallback error={error} onRetry={this.handleRetry} />;
    }

    return this.props.children;
  }
}
