// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // アプリのコードだけを見る。.github は atomaton の生成物とスキルの置き場で、
    // アプリの lint 規約で測るものではない。assets/db は生成した SQLite ファイル。
    ignores: ['.expo/**', '.github/**', 'dist/**', 'assets/db/**'],
  },
]);
