import { describe, expect, it, beforeEach } from 'vitest';

import { currentAccount, signInWithGoogle, signOutOfGoogle } from './google';

describe('google(スタブ)', () => {
  beforeEach(() => {
    signOutOfGoogle();
  });

  it('サインインするとアカウントが入り、サインアウトで消える', async () => {
    expect(currentAccount()).toBeNull();

    const account = await signInWithGoogle();
    expect(account.name).not.toBe('');
    expect(currentAccount()).toEqual(account);

    signOutOfGoogle();
    expect(currentAccount()).toBeNull();
  });
});
