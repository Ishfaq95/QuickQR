import React, { type ReactElement } from 'react';
import ReactTestRenderer, {
  type ReactTestRenderer as Renderer,
} from 'react-test-renderer';

import { AppErrorProvider } from '@/components/AppErrorProvider';
import { ThemeProvider } from '@/theme';

export function renderWithProviders(element: ReactElement): Renderer {
  let tree!: Renderer;

  ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <ThemeProvider initialScheme="light">
        <AppErrorProvider>{element}</AppErrorProvider>
      </ThemeProvider>,
    );
  });

  return tree;
}

export function getAllTextContent(root: Renderer['root']): string[] {
  const texts: string[] = [];

  root.findAll(node => {
    if (node.type !== 'Text') {
      return false;
    }

    const { children } = node.props;

    if (typeof children === 'string') {
      texts.push(children);
    } else if (Array.isArray(children)) {
      texts.push(children.filter(item => typeof item === 'string').join(''));
    }

    return false;
  });

  return texts;
}

export function hasText(root: Renderer['root'], text: string): boolean {
  return getAllTextContent(root).some(content => content.includes(text));
}
