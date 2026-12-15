import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    // 画面の部品(`src/ui/`)をテストで描くため。`react-native` の実体は Flow で
    // 書かれていて Node からは読めないので、ブラウザ向けの実装に差し替える。
    // 単体テストは node 環境のまま、描くテストだけが jsdom を名乗る。
    alias: { 'react-native': 'react-native-web' },
  },
});
