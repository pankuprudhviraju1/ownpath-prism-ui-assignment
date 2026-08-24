import { describe, expect, it } from 'vitest';
import { buildSemanticTokens } from '../tokens/brand';
import { emitLayer, mergeEmitted } from '../tokens/emit';
import { GLOBAL_TOKENS } from '../tokens/global';
import { DEFAULT_PRESET } from './presets';
import { composeThemeLayers, ThemeProvider } from './ThemeProvider';

describe('ThemeProvider library isolation', () => {
  it('keys its stateful provider by persistence key', () => {
    const volt = ThemeProvider({
      storageKey: 'prism-ui-theme:volt',
      children: null,
    });
    const atlas = ThemeProvider({
      storageKey: 'prism-ui-theme:atlas-web',
      children: null,
    });

    expect(volt.key).toBe('prism-ui-theme:volt');
    expect(atlas.key).toBe('prism-ui-theme:atlas-web');
    expect(volt.key).not.toBe(atlas.key);
  });

  it('lets a selected gray tint override the fixed global gray scale', () => {
    const semantic = buildSemanticTokens({
      ...DEFAULT_PRESET,
      grayTint: 'mauve',
    });
    const emitted = mergeEmitted(
      ...composeThemeLayers(GLOBAL_TOKENS, semantic, []).map(emitLayer),
    );
    const semanticGray = emitLayer(semantic).light['--ev-gray-6'];

    expect(emitted.light['--ev-gray-6']).toBe(semanticGray);
    expect(emitted.light['--ev-gray-6']).not.toBe(
      emitLayer(GLOBAL_TOKENS).light['--ev-gray-6'],
    );
  });
});
