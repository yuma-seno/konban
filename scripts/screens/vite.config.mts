/**
 * 画面を撮るためのビルド設定。
 *
 * `src/ui` の部品は react-native の View / Text / Pressable で書いてあるので、描画先を
 * react-native-web に差し替えるだけでブラウザで同じ木が組める。ネイティブの画面
 * (`src/app`)は expo-router と SQLite に触るので、ここには入れない。
 */
import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  resolve: {
    alias: {
      'react-native': 'react-native-web',
      // react-native-svg はネイティブの View を前提にした実装と、ブラウザ用の実装を
      // 同じパッケージに入れている。web 側を名指ししないと、ネイティブのコードが
      // react-native-web の上で動いてしまう。
      'react-native-svg': 'react-native-svg/lib/module/ReactNativeSVG.web.js',
    },
    extensions: ['.web.tsx', '.tsx', '.ts', '.web.js', '.js', '.jsx', '.json'],
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    __DEV__: JSON.stringify(false),
  },
  esbuild: {
    jsx: 'automatic',
  },
  build: {
    outDir: process.env.SCREENS_OUT_DIR ?? '/tmp/konban-screens/dist',
    emptyOutDir: true,
    minify: false,
  },
});
