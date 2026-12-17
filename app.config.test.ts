import { afterEach, describe, expect, it, vi } from 'vitest';

import appConfig, { googleSignInPlugins } from './app.config.js';

const PLUGIN = '@react-native-google-signin/google-signin';
const IOS_ID = '123456-abc.apps.googleusercontent.com';

function build(): { plugins: unknown[]; extra: Record<string, string> } {
  return (appConfig as (context: never) => unknown)({ config: { plugins: ['expo-router'], extra: { googleWebClientId: '', googleIosClientId: '' } } } as never) as { plugins: unknown[]; extra: Record<string, string> };
}

afterEach(() => vi.unstubAllEnvs());

describe('app.config.js', () => {
  it('ID が未設定でも落ちず、plugin は加えない', () => {
    vi.stubEnv('GOOGLE_WEB_CLIENT_ID', undefined as unknown as string);
    vi.stubEnv('GOOGLE_IOS_CLIENT_ID', undefined as unknown as string);
    const config = build();
    expect(config.plugins).toEqual(['expo-router']);
    expect(config.extra).toEqual({ googleWebClientId: '', googleIosClientId: '' });
  });

  it('iOS の ID があれば反転した iosUrlScheme つきで plugin を加える', () => {
    vi.stubEnv('GOOGLE_WEB_CLIENT_ID', 'web-id');
    vi.stubEnv('GOOGLE_IOS_CLIENT_ID', IOS_ID);
    const config = build();
    expect(config.plugins).toContainEqual([PLUGIN, { iosUrlScheme: 'com.googleusercontent.apps.123456-abc' }]);
    expect(config.extra.googleWebClientId).toBe('web-id');
  });

  it('形の違う iOS の ID では plugin を加えない', () => {
    expect(googleSignInPlugins('not-an-id')).toEqual([]);
  });
});
